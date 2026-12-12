## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[14,20] comment[21,28|23,26|21,23]/* name[29,30] +/-[31,32] comment[33,40|35,38|33,35]/* name[41,42] }[43,44] function[45,53] name[54,55] ([55,56] )[56,57] {[57,58] return[59,65] ([66,67] comment[68,72|70,72|68,70]// name[74,75] )[75,76] }[77,78] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body[0]: FunctionDeclaration[0,44]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,44]
      body: ReturnStatement[14,42]
        argument: BinaryExpression[29,42] operator="+"
          left: Identifier[29,30] name="x"
          right: Identifier[41,42] name="y"
  body[1]: FunctionDeclaration[45,78]
    id: Identifier[54,55] name="g"
    body: BlockStatement[57,78]
      body: ReturnStatement[59,76]
        argument: Identifier[74,75] name="x"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return x + y;
}
function g() {
  return x;
}
```

## prints {"mode":"minify"}: code

```
function f(){return x+y}function g(){return x}
```

## prints {"mode":"minify","compress":{},"format":{"comments":"all"}}: code

```
function f(){/* a */return x+/* b */y}function g(){// c
return x}
```

## prints {"mode":"copy"}: code

```
function f(){ return /* a */ x + /* b */ y } function g(){ return ( // c
 x) }
```
