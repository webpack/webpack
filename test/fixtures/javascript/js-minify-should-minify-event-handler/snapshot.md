## tokenizes: tokens

```
if[0,2] ([3,4] name[4,10] .[10,11] name[11,12] )[12,13] {[14,15] name[16,23] .[23,24] name[24,27] ([27,28] string[28,37|29,36]="clicked" ,[37,38] name[39,44] )[44,45] ;[45,46] }[47,48] else[49,53] {[54,55] name[56,61] ([61,62] string[62,66|63,65]="no" )[66,67] ;[67,68] }[69,70] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body: IfStatement[0,70]
    test: MemberExpression[4,12]
      object: Identifier[4,10] name="window"
      property: Identifier[11,12] name="x"
    consequent: BlockStatement[14,48]
      body: ExpressionStatement[16,46]
        expression: CallExpression[16,45]
          callee: MemberExpression[16,27]
            object: Identifier[16,23] name="console"
            property: Identifier[24,27] name="log"
          arguments[0]: Literal[28,37] value="clicked" raw="\"clicked\""
          arguments[1]: Identifier[39,44] name="event"
    alternate: BlockStatement[54,70]
      body: ExpressionStatement[56,68]
        expression: CallExpression[56,67]
          callee: Identifier[56,61] name="alert"
          arguments: Literal[62,66] value="no" raw="\"no\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
if(window.x){console.log("clicked",event)}else{alert("no")}
```

## prints {"print":"jsMinify","as":"event-handler","minimizer":{"extractComments":true,"asset":"handler.js"}}: code

```
window.x?console.log("clicked",event):alert("no")
```

## prints {"print":"jsMinify","as":"event-handler","minimizer":{"extractComments":true,"asset":"handler.js"}}: minimizer

```
{"extractedComments":[]}
```

## prints {"print":"jsMinify","as":"event-handler","minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"handler.js"}}: code

```
window.x?console.log("clicked",event):alert("no")
```

## prints {"print":"jsMinify","as":"event-handler","minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"handler.js"}}: minimizer

```
{"map":{"version":3,"file":"handler.js","sources":["handler.js"],"sourcesContent":["if (window.x) { console.log(\"clicked\", event); } else { alert(\"no\"); }"],"names":["window","console","event","alert"],"mappings":"AAAIA,SAAYC,YAAY,UAAWC,OAAiBC,MAAM"},"extractedComments":[]}
```
