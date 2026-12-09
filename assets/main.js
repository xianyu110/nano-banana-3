(function(){
  var data={
    py:'import requests\n\nBASE = "https://tryallapi.com/v1"\nKEY  = "YOUR_API_KEY"\n\nresp = requests.post(\n    f"{BASE}/images/generations",\n    headers={"Authorization": f"Bearer {KEY}"},\n    json={\n        # 当前价目里已有的图像模型；Nano Banana 3 上架后\n        # 把这里换成控制台里显示的 ID（官方 ID：gemini-nano-banana-3）\n        "model": "gemini-nano-banana-2.1",\n        "prompt": "一只戴墨镜的香蕉，在霓虹夜景里骑滑板，电影感",\n        "n": 1,\n    },\n    timeout=180,\n)\nprint(resp.json())',
    curl:'curl https://tryallapi.com/v1/images/generations \\\n  -H "Authorization: Bearer YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "model": "gemini-nano-banana-2.1",\n    "prompt": "一只戴墨镜的香蕉，在霓虹夜景里骑滑板，电影感",\n    "n": 1\n  }\'',
    js:'const res = await fetch("https://tryallapi.com/v1/images/generations", {\n  method: "POST",\n  headers: {\n    "Authorization": "Bearer YOUR_API_KEY",\n    "Content-Type": "application/json",\n  },\n  body: JSON.stringify({\n    // Nano Banana 3 上架后，换成控制台里显示的模型 ID\n    model: "gemini-nano-banana-2.1",\n    prompt: "一只戴墨镜的香蕉，在霓虹夜景里骑滑板，电影感",\n    n: 1,\n  }),\n});\nconsole.log(await res.json());'
  };
  var pre=document.getElementById('code'),btns=document.querySelectorAll('.tabs button');
  function show(k){pre.textContent=data[k];btns.forEach(function(b){b.classList.toggle('on',b.dataset.k===k)})}
  btns.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.k)})});
  show('py');
})();
