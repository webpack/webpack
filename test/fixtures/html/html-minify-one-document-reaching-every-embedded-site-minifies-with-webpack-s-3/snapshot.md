## tokenizes: tokens

```
open[0,7|1,6] text[7,498] close[498,506|500,505] end=506
```

## parses: tree

```
Document[0,506]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,506] name="style" name[1,6] content[7,498] startTag[0,7] endTag[498,506]
        childNodes: Text[7,498] value=".a{color:red;margin:10px}.svg{background:url(\"data:image/svg+xml,<svg>   <rect  fill='red' />   </svg>\")}.css{background:url(\"data:text/css,.i {  color : #ff0000  }\")}.html{background:url(\"data:text/html,<div>  <!-- x -->  <p>hi</p>  </div>\")}.json{background:url('data:application/json,{ \"a\" :  1 }')}.js{background:url(\"data:text/javascript,var  a  =  1 ;\")}.b64{background:url(data:text/css;base64,LmlubmVyIHsgIGNvbG9yIDogI2ZmMDAwMCAgfQ==)}.png{background:url(data:image/png;base64,AAAA)}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style
  >.a{color:red;margin:10px}.svg{background:url("data:image/svg+xml,<svg>   <rect  fill='red' />   </svg>")}.css{background:url("data:text/css,.i {  color : #ff0000  }")}.html{background:url("data:text/html,<div>  <!-- x -->  <p>hi</p>  </div>")}.json{background:url('data:application/json,{ "a" :  1 }')}.js{background:url("data:text/javascript,var  a  =  1 ;")}.b64{background:url(data:text/css;base64,LmlubmVyIHsgIGNvbG9yIDogI2ZmMDAwMCAgfQ==)}.png{background:url(data:image/png;base64,AAAA)}</style
>
```

## prints {"mode":"minify"}: code

```
<style>.a{color:red;margin:10px}.svg{background:url("data:image/svg+xml,<svg>   <rect  fill='red' />   </svg>")}.css{background:url("data:text/css,.i {  color : #ff0000  }")}.html{background:url("data:text/html,<div>  <!-- x -->  <p>hi</p>  </div>")}.json{background:url('data:application/json,{ "a" :  1 }')}.js{background:url("data:text/javascript,var  a  =  1 ;")}.b64{background:url(data:text/css;base64,LmlubmVyIHsgIGNvbG9yIDogI2ZmMDAwMCAgfQ==)}.png{background:url(data:image/png;base64,AAAA)}</style>
```

## prints {"mode":"copy"}: code

```
<style>.a{color:red;margin:10px}.svg{background:url("data:image/svg+xml,<svg>   <rect  fill='red' />   </svg>")}.css{background:url("data:text/css,.i {  color : #ff0000  }")}.html{background:url("data:text/html,<div>  <!-- x -->  <p>hi</p>  </div>")}.json{background:url('data:application/json,{ "a" :  1 }')}.js{background:url("data:text/javascript,var  a  =  1 ;")}.b64{background:url(data:text/css;base64,LmlubmVyIHsgIGNvbG9yIDogI2ZmMDAwMCAgfQ==)}.png{background:url(data:image/png;base64,AAAA)}</style>
```
