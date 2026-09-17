try
  (
    if false
    then 20
    else (
      try find (fun v -> v >= 30) Empty with
      Not_found -> find (fun v -> v >= 30) Empty
    )
  )
with
Not_found ->
  find
    (fun v -> v >= 30)
    (Node { left = Empty; value = 30; right = Empty })
