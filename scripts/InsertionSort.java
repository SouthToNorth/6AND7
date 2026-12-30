import java.util.Arrays;

public class InsertionSort {
    /** 使用插入排序对数组进行升序排序（原地排序），并返回该数组。 */
    public static int[] insertionSort(int[] arr) {
        for (int i = 1; i < arr.length; i++) {
            int key = arr[i];
            int j = i - 1;
            while (j >= 0 && arr[j] > key) {
                arr[j + 1] = arr[j];
                j--;
            }
            arr[j + 1] = key;
        }
        return arr;
    }

    public static void main(String[] args) {
        int[] sample = {64, 34, 25, 12, 22, 11, 90};
        System.out.println("原始数组: " + Arrays.toString(sample));
        System.out.println("排序结果: " + Arrays.toString(insertionSort(sample)));
    }
}
