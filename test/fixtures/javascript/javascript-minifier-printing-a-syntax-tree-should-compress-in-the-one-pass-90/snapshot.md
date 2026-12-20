## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[14,17] name[18,19] =[20,21] name[22,26] ,[26,27] name[28,29] =[30,31] name[32,38] ,[38,39] name[40,41] =[42,43] name[44,48] .[48,49] name[49,54] ,[54,55] name[56,57] =[58,59] name[60,75] ,[75,76] name[77,78] =[79,80] name[81,85] [[85,86] name[86,87] ][87,88] ,[88,89] name[90,91] =[92,93] name[94,98] ?.[98,100] name[100,101] ;[101,102] }[103,104] function[105,113] name[114,115] ([115,116] )[116,117] {[117,118] try[119,122] {[123,124] var[125,128] name[129,130] =[131,132] name[133,137] ;[137,138] }[139,140] catch[141,146] ([147,148] name[148,149] )[149,150] {[151,152] }[152,153] }[154,155] end=155
```

## parses: tree

```
Program[0,155] sourceType="module"
  body[0]: FunctionDeclaration[0,104]
    id: Identifier[9,10] name="h"
    body: BlockStatement[12,104]
      body: VariableDeclaration[14,102] kind="var"
        declarations[0]: VariableDeclarator[18,26]
          id: Identifier[18,19] name="m"
          init: Identifier[22,26] name="Math"
        declarations[1]: VariableDeclarator[28,38]
          id: Identifier[28,29] name="w"
          init: Identifier[32,38] name="window"
        declarations[2]: VariableDeclarator[40,54]
          id: Identifier[40,41] name="j"
          init: MemberExpression[44,54]
            object: Identifier[44,48] name="JSON"
            property: Identifier[49,54] name="parse"
        declarations[3]: VariableDeclarator[56,75]
          id: Identifier[56,57] name="u"
          init: Identifier[60,75] name="undeclaredThing"
        declarations[4]: VariableDeclarator[77,88]
          id: Identifier[77,78] name="k"
          init: MemberExpression[81,88] computed
            object: Identifier[81,85] name="JSON"
            property: Identifier[86,87] name="x"
        declarations[5]: VariableDeclarator[90,101]
          id: Identifier[90,91] name="q"
          init: ChainExpression[94,101]
            expression: MemberExpression[94,101] optional
              object: Identifier[94,98] name="JSON"
              property: Identifier[100,101] name="p"
  body[1]: FunctionDeclaration[105,155]
    id: Identifier[114,115] name="t"
    body: BlockStatement[117,155]
      body: TryStatement[119,153]
        block: BlockStatement[123,140]
          body: VariableDeclaration[125,138] kind="var"
            declarations: VariableDeclarator[129,137]
              id: Identifier[129,130] name="m"
              init: Identifier[133,137] name="Math"
        handler: CatchClause[141,153]
          param: Identifier[148,149] name="e"
          body: BlockStatement[151,153]
```

## prints {"mode":"beautify"}: code

```
function h() {
  var m = Math,
  w = window,
  j = JSON.parse,
  u = undeclaredThing,
  k = JSON[x],
  q = JSON?.p;
}
function t() {
  try {
    var m = Math;
  } catch (e) {}
}
```

## prints {"mode":"minify"}: code

```
function h(){var m=Math,w=window,j=JSON.parse,u=undeclaredThing,k=JSON[x],q=JSON?.p}function t(){try{var m=Math}catch(e){}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function h(){undeclaredThing,JSON[x]}function t(){try{Math}catch(a){}}
```

## prints {"mode":"copy"}: code

```
function h(){ var m = Math, w = window, j = JSON.parse, u = undeclaredThing, k = JSON[x], q = JSON?.p; } function t(){ try { var m = Math; } catch (e) {} }
```
