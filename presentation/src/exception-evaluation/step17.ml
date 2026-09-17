try
  (
    if (fun v -> v >= 30) value
    then value
    else (
      try find (fun v -> v >= 30) left with
      Not_found -> find (fun v -> v >= 30) right
    )
  )
with
Not_found ->
  find
    (fun v -> v >= 30)
    (Node { left = Empty; value = 30; right = Empty })
