## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] =[13,14] num[15,16] )[16,17] {[18,19] }[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: FunctionDeclaration[0,20]
    id: Identifier[9,10] name="f"
    params: AssignmentPattern[11,16]
      left: Identifier[11,12] name="a"
      right: Literal[15,16] value=1 raw="1"
    body: BlockStatement[18,20]
```

## prints {"mode":"beautify"}: code

```
function f(a = 1) {}
```

## prints {"mode":"minify"}: code

```
function f(a=1){}
```

## prints {"mode":"copy"}: code

```
function f(a = 1) {}

```
