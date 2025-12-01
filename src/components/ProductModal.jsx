import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useSelector, useDispatch } from 'react-redux'
import { closeModal } from '../features/product/productSlice'
import {
    useCreateProductMutation,
    useUpdateProductMutation,
    useGetProductQuery,
} from '../services/product'

export default function ProductModal() {
    const dispatch = useDispatch()
    const { selectedProduct } = useSelector((s) => s.product)
    const isEdit = Boolean(selectedProduct?.id)

    const { data: productData, isFetching } = useGetProductQuery(selectedProduct?.id, { skip: !isEdit })

    const [createProduct, { isLoading: creating }] = useCreateProductMutation()
    const [updateProduct, { isLoading: updating }] = useUpdateProductMutation()

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            name: '',
            price: '',
            description: '',
            image: '',
        },
    })

    useEffect(() => {
        if (isEdit && productData?.data) {
            const p = productData.data
            reset({
                name: p.name || p.title || '',
                price: p.price ?? '',
                description: p.description || '',
                image: p.image || (p.images && p.images[0]) || '',
            })
        } else {
            reset({ name: '', price: '', description: '', image: '' })
        }
    }, [isEdit, productData, reset])

    async function onSubmit(values) {
        try {
            if (isEdit) {
                await updateProduct({ id: selectedProduct.id, ...values }).unwrap()
                alert('Cập nhật thành công')
            } else {
                await createProduct(values).unwrap()
                alert('Tạo thành công')
            }
            dispatch(closeModal())
        } catch (err) {
            console.error(err)
            alert('Thao tác thất bại')
        }
    }

    const loading = creating || updating || isFetching

    return (
        <div
            style={{
                position: 'fixed',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(0,0,0,0.4)',
                zIndex: 9999,
            }}
            onClick={() => dispatch(closeModal())}
        >
            <div
                style={{ width: 640, background: '#fff', borderRadius: 8, padding: 20 }}
                onClick={(e) => e.stopPropagation()}
            >
                <h3>{isEdit ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}</h3>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <div style={{ marginBottom: 12 }}>
                        <label style={{ display: 'block', marginBottom: 4 }}>Tên</label>
                        <input
                            type="text"
                            {...register('name', { required: 'Tên không được để trống' })}
                            style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
                        />
                        {errors.name && <div style={{ color: 'red', marginTop: 4 }}>{errors.name.message}</div>}
                    </div>

                    <div style={{ marginBottom: 12 }}>
                        <label style={{ display: 'block', marginBottom: 4 }}>Giá</label>
                        <input
                            type="number"
                            step="0.01"
                            {...register('price', {
                                required: 'Giá không được để trống',
                                valueAsNumber: true,
                                validate: (v) => (v > 0 ? true : 'Giá phải lớn hơn 0'),
                            })}
                            style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
                        />
                        {errors.price && <div style={{ color: 'red', marginTop: 4 }}>{errors.price.message}</div>}
                    </div>

                    <div style={{ marginBottom: 12 }}>
                        <label style={{ display: 'block', marginBottom: 4 }}>Mô tả</label>
                        <textarea
                            rows={4}
                            {...register('description')}
                            style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
                        />
                    </div>

                    <div style={{ marginBottom: 12 }}>
                        <label style={{ display: 'block', marginBottom: 4 }}>Ảnh (URL)</label>
                        <input
                            type="text"
                            {...register('image', {
                                pattern: {
                                    value: /^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp))$/i,
                                    message: 'URL ảnh không hợp lệ',
                                },
                            })}
                            style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
                        />
                        {errors.image && <div style={{ color: 'red', marginTop: 4 }}>{errors.image.message}</div>}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                        <button
                            type="button"
                            onClick={() => dispatch(closeModal())}
                            style={{ padding: '8px 12px', background: '#eee', border: 'none', borderRadius: 4 }}
                        >
                            Hủy
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                padding: '8px 12px',
                                background: loading ? '#ccc' : '#007bff',
                                color: '#fff',
                                border: 'none',
                                borderRadius: 4,
                                cursor: loading ? 'not-allowed' : 'pointer',
                            }}
                        >
                            {loading ? (isFetching ? 'Đang tải...' : isEdit ? 'Đang cập nhật...' : 'Đang tạo...') : isEdit ? 'Cập nhật' : 'Tạo'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}