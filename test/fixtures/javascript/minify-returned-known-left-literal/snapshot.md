## tokenizes: tokens

```
function[9,17] name[18,21] ([21,22] name[22,23] )[23,24] {[25,26] var[27,30] name[31,32] =[33,34] num[35,36] ,[36,37] name[38,39] =[40,41] num[42,43] ;[43,44] return[45,51] name[52,53] _=[54,56] name[57,58] ;[58,59] }[60,61] function[70,78] name[79,82] ([82,83] name[83,84] )[84,85] {[86,87] var[88,91] name[92,93] =[94,95] num[96,97] ,[97,98] name[99,100] =[101,102] num[103,104] ;[104,105] return[106,112] name[113,114] _=[115,117] ++/--[118,120] name[120,121] ;[121,122] }[123,124] end=125
```

## parses: tree

```
Program[0,125] sourceType="module"
  body[0]: FunctionDeclaration[9,61]
    id: Identifier[18,21] name="f10"
    params: Identifier[22,23] name="x"
    body: BlockStatement[25,61]
      body[0]: VariableDeclaration[27,44] kind="var"
        declarations[0]: VariableDeclarator[31,36]
          id: Identifier[31,32] name="a"
          init: Literal[35,36] value=5 raw="5"
        declarations[1]: VariableDeclarator[38,43]
          id: Identifier[38,39] name="b"
          init: Literal[42,43] value=3 raw="3"
      body[1]: ReturnStatement[45,59]
        argument: AssignmentExpression[52,58] operator="+="
          left: Identifier[52,53] name="a"
          right: Identifier[57,58] name="b"
  body[1]: FunctionDeclaration[70,124]
    id: Identifier[79,82] name="f11"
    params: Identifier[83,84] name="x"
    body: BlockStatement[86,124]
      body[0]: VariableDeclaration[88,105] kind="var"
        declarations[0]: VariableDeclarator[92,97]
          id: Identifier[92,93] name="a"
          init: Literal[96,97] value=5 raw="5"
        declarations[1]: VariableDeclarator[99,104]
          id: Identifier[99,100] name="b"
          init: Literal[103,104] value=3 raw="3"
      body[1]: ReturnStatement[106,122]
        argument: AssignmentExpression[113,121] operator="+="
          left: Identifier[113,114] name="a"
          right: UpdateExpression[118,121] prefix operator="--"
            argument: Identifier[120,121] name="b"
```

## prints {"mode":"beautify"}: code

```
function f10(x) {
  var a = 5, b = 3;
  return a += b;
}
function f11(x) {
  var a = 5, b = 3;
  return a += --b;
}
```

## prints {"mode":"minify"}: code

```
function f10(x){var a=5,b=3;return a+=b}function f11(x){var a=5,b=3;return a+=--b}
```

## prints {"mode":"minify","compress":{"defaults":false,"collapse_vars":true,"dead_code":true,"unused":true},"mangle":false,"sourceType":"script","module":false}: code

```
function f10(x){return 8}function f11(x){var b=3;return 5+--b}
```

## prints {"mode":"copy"}: code

```

        function f10(x) { var a = 5, b = 3; return a += b; }
        function f11(x) { var a = 5, b = 3; return a += --b; }

```

## prints {"mode":"minify","compress":{"defaults":false,"collapse_vars":true,"dead_code":true,"unused":true},"mangle":false,"module":false}: code

```
function f10(x){return 8}function f11(x){var b=3;return 5+--b}
```

## prints {"mode":"minify","compress":{"defaults":false,"collapse_vars":true,"dead_code":true,"unused":true},"mangle":false,"module":false,"map":true}: code

```
function f10(x){return 8}function f11(x){var b=3;return 5+--b}
```

## prints {"mode":"minify","compress":{"defaults":false,"collapse_vars":true,"dead_code":true,"unused":true},"mangle":false,"module":false,"map":true}: map

```
1:0 function  <- 2:8
1:9 f10( <- 2:17 f10
1:13 x){ <- 2:21 x
1:16 return  <- 2:44
1:23 8} <- 2:51
1:25 function  <- 3:8
1:34 f11( <- 3:17 f11
1:38 x){ <- 3:21 x
1:41 var  <- 3:26
1:45 b= <- 3:37 b
1:47 3; <- 3:41
1:49 return  <- 3:44
1:56 5+ <- 3:34
1:58 -- <- 3:56
1:60 b} <- 3:58 b
```
