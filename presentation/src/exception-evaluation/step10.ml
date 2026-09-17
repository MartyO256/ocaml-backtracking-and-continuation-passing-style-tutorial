if (fun v -> v >= 30) 10
then 10
else (
  try
    find
      (fun v -> v >= 30)
      (Node { left = Empty; value = 20; right = Empty })
  with
  Not_found ->
    find
      (fun v -> v >= 30)
      (Node { left = Empty; value = 30; right = Empty })
)
