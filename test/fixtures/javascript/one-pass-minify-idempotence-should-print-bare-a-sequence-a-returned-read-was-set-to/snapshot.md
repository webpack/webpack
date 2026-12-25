## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] ([19,20] name[20,21] ([21,22] )[22,23] ,[23,24] name[24,25] ([25,26] )[26,27] )[27,28] ;[28,29] return[29,35] name[36,37] }[37,38] function[38,46] name[47,48] ([48,49] )[49,50] {[50,51] var[51,54] name[55,56] =[56,57] ([57,58] name[58,59] ([59,60] )[60,61] ,[61,62] name[62,63] ([63,64] )[64,65] )[65,66] ;[66,67] throw[67,72] name[73,74] }[74,75] name[75,76] ([76,77] )[77,78] ,[78,79] name[79,80] ([80,81] )[81,82] ;[82,83] end=83
```

## parses: tree

```
Program[0,83] sourceType="module"
  body[0]: FunctionDeclaration[0,38]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,38]
      body[0]: VariableDeclaration[13,29] kind="var"
        declarations: VariableDeclarator[17,28]
          id: Identifier[17,18] name="a"
          init: SequenceExpression[20,27]
            expressions[0]: CallExpression[20,23]
              callee: Identifier[20,21] name="g"
            expressions[1]: CallExpression[24,27]
              callee: Identifier[24,25] name="h"
      body[1]: ReturnStatement[29,37]
        argument: Identifier[36,37] name="a"
  body[1]: FunctionDeclaration[38,75]
    id: Identifier[47,48] name="t"
    body: BlockStatement[50,75]
      body[0]: VariableDeclaration[51,67] kind="var"
        declarations: VariableDeclarator[55,66]
          id: Identifier[55,56] name="a"
          init: SequenceExpression[58,65]
            expressions[0]: CallExpression[58,61]
              callee: Identifier[58,59] name="g"
            expressions[1]: CallExpression[62,65]
              callee: Identifier[62,63] name="h"
      body[1]: ThrowStatement[67,74]
        argument: Identifier[73,74] name="a"
  body[2]: ExpressionStatement[75,83]
    expression: SequenceExpression[75,82]
      expressions[0]: CallExpression[75,78]
        callee: Identifier[75,76] name="f"
      expressions[1]: CallExpression[79,82]
        callee: Identifier[79,80] name="t"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a = (g(), h());
  return a;
}
function t() {
  var a = (g(), h());
  throw a;
}
f(), t();
```

## prints {"mode":"minify"}: code

```
function f(){var a=(g(),h());return a}function t(){var a=(g(),h());throw a}f(),t();
```

## prints {"mode":"copy"}: code

```
function f(){var a=(g(),h());return a}function t(){var a=(g(),h());throw a}f(),t();
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{},"mangle":false}: code

```
function f(){return g(),h()}function t(){throw g(),h()}f(),t();
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{},"mangle":false,"map":true}: code

```
function f(){return g(),h()}function t(){throw g(),h()}f(),t();
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{},"mangle":false,"map":true}: map

```
1:0 function  <- 1:0
1:9 f(){ <- 1:9 f
1:13 return  <- 1:29
1:20 g(), <- 1:20 g
1:24 h()} <- 1:24 h
1:28 function  <- 1:38
1:37 t(){ <- 1:47 t
1:41 throw  <- 1:67
1:47 g(), <- 1:58 g
1:51 h()} <- 1:62 h
1:55 f(), <- 1:75 f
1:59 t(); <- 1:79 t
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{},"mangle":true,"map":true}: code

```
function f(){return g(),h()}function t(){throw g(),h()}f(),t();
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{},"mangle":true,"map":true}: map

```
1:0 function  <- 1:0
1:9 f(){ <- 1:9 f
1:13 return  <- 1:29
1:20 g(), <- 1:20 g
1:24 h()} <- 1:24 h
1:28 function  <- 1:38
1:37 t(){ <- 1:47 t
1:41 throw  <- 1:67
1:47 g(), <- 1:58 g
1:51 h()} <- 1:62 h
1:55 f(), <- 1:75 f
1:59 t(); <- 1:79 t
```

## prints {"mode":"minify","sourceType":"script","module":true,"compress":{},"mangle":false,"map":true}: code

```
function f(){return g(),h()}function t(){throw g(),h()}f(),t();
```

## prints {"mode":"minify","sourceType":"script","module":true,"compress":{},"mangle":false,"map":true}: map

```
1:0 function  <- 1:0
1:9 f(){ <- 1:9 f
1:13 return  <- 1:29
1:20 g(), <- 1:20 g
1:24 h()} <- 1:24 h
1:28 function  <- 1:38
1:37 t(){ <- 1:47 t
1:41 throw  <- 1:67
1:47 g(), <- 1:58 g
1:51 h()} <- 1:62 h
1:55 f(), <- 1:75 f
1:59 t(); <- 1:79 t
```

## prints {"mode":"minify","sourceType":"script","module":true,"compress":{},"mangle":true,"map":true}: code

```
function f(){return g(),h()}function t(){throw g(),h()}f(),t();
```

## prints {"mode":"minify","sourceType":"script","module":true,"compress":{},"mangle":true,"map":true}: map

```
1:0 function  <- 1:0
1:9 f(){ <- 1:9 f
1:13 return  <- 1:29
1:20 g(), <- 1:20 g
1:24 h()} <- 1:24 h
1:28 function  <- 1:38
1:37 t(){ <- 1:47 t
1:41 throw  <- 1:67
1:47 g(), <- 1:58 g
1:51 h()} <- 1:62 h
1:55 f(), <- 1:75 f
1:59 t(); <- 1:79 t
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{},"mangle":false}: code

```
g(),h(),function(){throw g(),h()}();
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{},"mangle":false,"map":true}: code

```
g(),h(),function(){throw g(),h()}();
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{},"mangle":false,"map":true}: map

```
1:0 g(), <- 1:20 g
1:4 h(), <- 1:24 h
1:8 function(){ <- 1:38
1:19 throw  <- 1:67
1:25 g(), <- 1:58 g
1:29 h()}(); <- 1:62 h
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{},"mangle":true,"map":true}: code

```
g(),h(),function(){throw g(),h()}();
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{},"mangle":true,"map":true}: map

```
1:0 g(), <- 1:20 g
1:4 h(), <- 1:24 h
1:8 function(){ <- 1:38
1:19 throw  <- 1:67
1:25 g(), <- 1:58 g
1:29 h()}(); <- 1:62 h
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":false,"map":true}: code

```
g(),h(),function(){throw g(),h()}();
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":false,"map":true}: map

```
1:0 g(), <- 1:20 g
1:4 h(), <- 1:24 h
1:8 function(){ <- 1:38
1:19 throw  <- 1:67
1:25 g(), <- 1:58 g
1:29 h()}(); <- 1:62 h
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"map":true}: code

```
g(),h(),function(){throw g(),h()}();
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"map":true}: map

```
1:0 g(), <- 1:20 g
1:4 h(), <- 1:24 h
1:8 function(){ <- 1:38
1:19 throw  <- 1:67
1:25 g(), <- 1:58 g
1:29 h()}(); <- 1:62 h
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":false,"mangle":true}: code

```
function a(){var a=(g(),h());return a}function t(){var a=(g(),h());throw a}a(),t();
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{"inline":false},"mangle":true}: code

```
function a(){return g(),h()}function t(){throw g(),h()}a(),t();
```
