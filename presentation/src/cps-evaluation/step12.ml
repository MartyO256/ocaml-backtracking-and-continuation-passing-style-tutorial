if (fun v -> v >= 30) value
then success value
else
  find_cps (fun v -> v >= 30)
    left
    success
    (fun () -> 
      find_cps (fun v -> v >= 30)
        right
        success
        failure
    )