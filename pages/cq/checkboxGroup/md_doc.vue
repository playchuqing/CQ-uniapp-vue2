<template>
  <view>
	<web-view src="http://xiaochuqing.com/"></web-view>
  </view>
</template>

<script>



export default {
  data() {
    return {
		mdHtml:""
    };
  },
  onLoad() {
   
  },
  methods: {
	  readLocalMdFile() {
	    const mdPath = 'http://xiaochuqing.com/static/docs/CheckboxManager.md'; // App端直接用此路径
	    uni.request({
	      url: mdPath,
	      method: 'GET',
	      success: (res) => {
	        const htmlStr = marked.parse(res.data);
	        this.mdHtml = this.htmlToRichTextNodes(htmlStr);
	      }
	    });
	  }
  }
};
</script>

<style scoped lang="scss">

</style>