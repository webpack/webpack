## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] name[25,26] ?[26,27] ([27,28] name[28,29] |[29,30] num[30,31] )[31,32] ==/!=/===/!==[32,35] num[35,36] :[36,37] ([37,38] name[38,39] |[39,40] num[40,41] )[41,42] ==/!=/===/!==[42,45] num[45,46] }[46,47] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: FunctionDeclaration[0,47]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="t"
    params[1]: Identifier[13,14] name="a"
    params[2]: Identifier[15,16] name="b"
    body: BlockStatement[17,47]
      body: ReturnStatement[18,46]
        argument: ConditionalExpression[25,46]
          test: Identifier[25,26] name="t"
          consequent: BinaryExpression[27,36] operator="!=="
            left: BinaryExpression[28,31] operator="|"
              left: Identifier[28,29] name="a"
              right: Literal[30,31] value=0 raw="0"
            right: Literal[35,36] value=0 raw="0"
          alternate: BinaryExpression[37,46] operator="!=="
            left: BinaryExpression[38,41] operator="|"
              left: Identifier[38,39] name="b"
              right: Literal[40,41] value=0 raw="0"
            right: Literal[45,46] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function f(t, a, b) {
  return t ? (a | 0) !== 0 : (b | 0) !== 0;
}
```

## prints {"mode":"minify"}: code

```
function f(t,a,b){return t?(a|0)!==0:(b|0)!==0}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(t,a,b){return!!(t?a|0:b|0)}
```

## prints {"mode":"minify","compress":{},"mangle":false,"map":true}: code

```
function f(t,a,b){return!!(t?a|0:b|0)}
```

## prints {"mode":"minify","compress":{},"mangle":false,"map":true}: map

```
1:0 function  <- 1:0
1:9 f( <- 1:9 f
1:11 t, <- 1:11 t
1:13 a, <- 1:13 a
1:15 b){ <- 1:15 b
1:18 return <- 1:18
1:24 !!( <- 1:25
1:27 t? <- 1:25 t
1:29 a| <- 1:28 a
1:31 0: <- 1:30
1:33 b| <- 1:38 b
1:35 0)} <- 1:40
```

## prints {"mode":"copy"}: code

```
function f(t,a,b){return t?(a|0)!==0:(b|0)!==0}

```
