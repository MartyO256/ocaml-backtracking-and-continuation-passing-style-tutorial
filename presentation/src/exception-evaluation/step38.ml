if (fun v -> v >= 30) 30
then 30
else (
  try find (fun v -> v >= 30) Empty with
  Not_found -> find (fun v -> v >= 30) Empty
)