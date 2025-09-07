import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';


export default function ImgList(){
    const itemData = [
        {
            img: 'https://static.independent.co.uk/s3fs-public/thumbnails/image/2017/12/26/10/forestbathing-arashiyama-alexander-de-leon-battista.jpg?width=1200&height=1200&fit=crop',
            title: 'event 1'
        },
        {
            img: 'https://static.independent.co.uk/s3fs-public/thumbnails/image/2017/12/26/10/forestbathing-arashiyama-alexander-de-leon-battista.jpg?width=1200&height=1200&fit=crop',
            title: 'event 2'
        },
        {
            img: 'https://static.independent.co.uk/s3fs-public/thumbnails/image/2017/12/26/10/forestbathing-arashiyama-alexander-de-leon-battista.jpg?width=1200&height=1200&fit=crop',
            title: 'event 1'
        },
        {
            img: 'https://static.independent.co.uk/s3fs-public/thumbnails/image/2017/12/26/10/forestbathing-arashiyama-alexander-de-leon-battista.jpg?width=1200&height=1200&fit=crop',
            title: 'event 2'
        },
        {
            img: 'https://static.independent.co.uk/s3fs-public/thumbnails/image/2017/12/26/10/forestbathing-arashiyama-alexander-de-leon-battista.jpg?width=1200&height=1200&fit=crop',
            title: 'event 1'
        },
        {
            img: 'https://static.independent.co.uk/s3fs-public/thumbnails/image/2017/12/26/10/forestbathing-arashiyama-alexander-de-leon-battista.jpg?width=1200&height=1200&fit=crop',
            title: 'event 2'
        },
        {
            img: 'https://static.independent.co.uk/s3fs-public/thumbnails/image/2017/12/26/10/forestbathing-arashiyama-alexander-de-leon-battista.jpg?width=1200&height=1200&fit=crop',
            title: 'event 1'
        },
        {
            img: 'https://static.independent.co.uk/s3fs-public/thumbnails/image/2017/12/26/10/forestbathing-arashiyama-alexander-de-leon-battista.jpg?width=1200&height=1200&fit=crop',
            title: 'event 2'
        },
        {
            img: 'https://static.independent.co.uk/s3fs-public/thumbnails/image/2017/12/26/10/forestbathing-arashiyama-alexander-de-leon-battista.jpg?width=1200&height=1200&fit=crop',
            title: 'event 2'
        },
        {
            img: 'https://static.independent.co.uk/s3fs-public/thumbnails/image/2017/12/26/10/forestbathing-arashiyama-alexander-de-leon-battista.jpg?width=1200&height=1200&fit=crop',
            title: 'event 1'
        },
        {
            img: 'https://static.independent.co.uk/s3fs-public/thumbnails/image/2017/12/26/10/forestbathing-arashiyama-alexander-de-leon-battista.jpg?width=1200&height=1200&fit=crop',
            title: 'event 2'
        },
        {
            img: 'https://static.independent.co.uk/s3fs-public/thumbnails/image/2017/12/26/10/forestbathing-arashiyama-alexander-de-leon-battista.jpg?width=1200&height=1200&fit=crop',
            title: 'event 1'
        },
        {
            img: 'https://static.independent.co.uk/s3fs-public/thumbnails/image/2017/12/26/10/forestbathing-arashiyama-alexander-de-leon-battista.jpg?width=1200&height=1200&fit=crop',
            title: 'event 2'
        },
        {
            img: 'https://static.independent.co.uk/s3fs-public/thumbnails/image/2017/12/26/10/forestbathing-arashiyama-alexander-de-leon-battista.jpg?width=1200&height=1200&fit=crop',
            title: 'event 1'
        },
        {
            img: 'https://static.independent.co.uk/s3fs-public/thumbnails/image/2017/12/26/10/forestbathing-arashiyama-alexander-de-leon-battista.jpg?width=1200&height=1200&fit=crop',
            title: 'event 2'
        }
        
    ]
    return(
        <section className='flex flex-col items-center justify-center h-screen space-y-4'>
            <h2 className='text-4xl font-medium mb-4'>Event Pictures</h2>
            <ImageList sx={{ width: 600, height: 500 }} cols={3} rowHeight={164} gap={36}>
                {itemData.map((item) => (
                    <ImageListItem key={item.img}>
                    <img
                        srcSet={`${item.img}?w=164&h=164&fit=crop&auto=format&dpr=2 2x`}
                        src={`${item.img}?w=164&h=164&fit=crop&auto=format`}
                        alt={item.title}
                        loading="lazy"
                        className='mt-8'
                    />
                    </ImageListItem>
                ))}
            </ImageList>
        </section>
    )
}