if true
then success 30
else
  find_cps (fun v -> v >= 30) Empty success
    (fun () -> find_cps (fun v -> v >= 30) Empty success failure)
