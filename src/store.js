import { configureStore} from "@reduxjs/toolkit"
import taskSlice from "./reducer"

export default configureStore({
    reducer: {
        task: taskSlice,
    },
});