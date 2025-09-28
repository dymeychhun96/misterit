$(document).ready(function () {
  let isProcessing = false;

  const handleSubmit = () => {
    let spinner = `<i class="fa-solid fa-spinner-scale fa-spin-pulse"></i> Checking...`;

    const keys = $("#inputKey").val().trim();

    if (!keys) return;

    if (isProcessing) return;

    const formData = {
      action: "gcid_LC_Check88",
      keys: keys,
      just_get_description: 1,
    };

    $.ajax({
      type: "POST",
      url: "https://msconfirmationid.com/wp-admin/admin-ajax.php",
      data: formData,
      dataType: "json",
      beforeSend: () => {
        isProcessing = true;
        $("#checkBtn").html(spinner);
        $("#checkBtn").prop("disabled", true);
      },
    })
      .then(
        (data) => {
          if (!data.success) {
            showToast(data.error, toastBackgound.danger);
            return;
          }

          let contentHtml = "";
          data.results.forEach((item) => {
            contentHtml += `Key: ${item.keyname_with_dash}\nDescription: ${item.prd}\nSub type: ${item.sub}\nError code: ${item.err_code}\nRemaining: ${item.remaining}\nTime: ${item.datetime_checked_done}\n==============\n`;
          });

          $("#result").text(contentHtml);
          $("#resultContainer").removeClass("d-none");
          showToast("Successfully Checked!");
        },
        (error) => {
          console.log(error);
        }
      )
      .always(() => {
        isProcessing = false;
        $("#checkBtn").text("Check");
        $("#checkBtn").prop("disabled", false);
      });
  };

  $("#formCheck").validate({
    rules: {
      inputKey: {
        required: true,
      },
    },
    messages: {
      inputKey: {
        required: "Keys is required!",
      },
    },
    errorElement: "span",
    errorPlacement: (error, element) => {
      error.addClass("invalid-feedback");
      element.closest("div").append(error);
    },
    highlight: (element) => {
      $(element).addClass("is-invalid");
    },
    unhighlight: (element) => {
      $(element).removeClass("is-invalid");
    },
    submitHandler: (form) => {
      handleSubmit();
    },
  });
});
