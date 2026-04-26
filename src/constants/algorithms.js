export const ALGORITHMS = {
  'Bubble Sort': {
    time: 'O(n²)',
    space: 'O(1)',
    best: 'O(n)',
    pseudocode: `for i = 0 to n-1
  for j = 0 to n-i-2
    if arr[j] > arr[j+1]
      swap(arr[j], arr[j+1])
    end if
  end for
end for`
  },
  'Quick Sort': {
    time: 'O(n log n)',
    space: 'O(log n)',
    best: 'O(n log n)',
    pseudocode: `pivot = partition(arr, low, high)
quickSort(arr, low, pivot - 1)
quickSort(arr, pivot + 1, high)`
  },
  'Merge Sort': {
    time: 'O(n log n)',
    space: 'O(n)',
    best: 'O(n log n)',
    pseudocode: `if low < high
  mid = (low + high) / 2
  mergeSort(arr, low, mid)
  mergeSort(arr, mid + 1, high)
  merge(arr, low, mid, high)
end if`
  },
  'Insertion Sort': {
    time: 'O(n²)',
    space: 'O(1)',
    best: 'O(n)',
    pseudocode: `for i = 1 to n-1
  key = arr[i]
  j = i - 1
  while j >= 0 and arr[j] > key
    arr[j+1] = arr[j]
    j = j - 1
  end while
  arr[j+1] = key
end for`
  },
  'Selection Sort': {
    time: 'O(n²)',
    space: 'O(1)',
    best: 'O(n²)',
    pseudocode: `for i = 0 to n-1
  min_idx = i
  for j = i+1 to n-1
    if arr[j] < arr[min_idx]
      min_idx = j
    end if
  end for
  swap(arr[min_idx], arr[i])
end for`
  }
};
