## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] name[9,11] =[12,13] [[14,15] num[15,16] ,[16,17] num[18,19] ][19,20] ;[20,21] false[22,27] ;[27,28] )[28,29] {[30,31] var[32,35] name[36,37] =[38,39] num[40,41] ;[41,42] }[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: ForStatement[0,44]
    init: VariableDeclaration[5,20] kind="var"
      declarations: VariableDeclarator[9,20]
        id: Identifier[9,11] name="se"
        init: ArrayExpression[14,20]
          elements[0]: Literal[15,16] value=1 raw="1"
          elements[1]: Literal[18,19] value=2 raw="2"
    test: Literal[22,27] value=false raw="false"
    body: BlockStatement[30,44]
      body: VariableDeclaration[32,42] kind="var"
        declarations: VariableDeclarator[36,41]
          id: Identifier[36,37] name="a"
          init: Literal[40,41] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
for (var se = [1, 2]; false;) {
  var a = 0;
}
```

## prints {"mode":"minify"}: code

```
for(var se=[1,2];false;){var a=0}
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
var se=[1,2],a;
```

## prints {"mode":"copy"}: code

```
for (var se = [1, 2]; false;) { var a = 0; }

```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true,"module":false}: code

```
var se=[1,2],a;
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true,"module":false,"map":true}: code

```
var se=[1,2],a;
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true,"module":false,"map":true}: map

```
1:0 var  <- 1:5
1:4 se= <- 1:9 se
1:7 [ <- 1:14
1:8 1, <- 1:15
1:10 2], <- 1:18
1:13 a; <- 1:36 a
```
