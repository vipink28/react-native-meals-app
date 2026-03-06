import { FlatList } from 'react-native';
import { CATEGORIES } from '../data/dummy-data';

function renderedCategoryItem(itemData) {
    return (
        <CategoryGridTile title={itemData.item.title} color={itemData.item.color} />
    );
}

const CategoriesScreen = () => {
    return (
        <FlatList
            data={CATEGORIES}
            keyExtractor={(item) => item.id}
            renderItem={renderedCategoryItem}
        />
    )
}

export default CategoriesScreen