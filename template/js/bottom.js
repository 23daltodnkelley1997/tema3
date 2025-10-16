//
if($("#add_config").is(':checked')){
	$("#hide_config").show();
}
else{
	$("#hide_config").hide();
}
$('#add_config').change(function(){
	if(this.checked == true || $(this).is(':checked')){
		$("#hide_config").show();
	}
	else{
		$("#hide_config").hide();
	}
});