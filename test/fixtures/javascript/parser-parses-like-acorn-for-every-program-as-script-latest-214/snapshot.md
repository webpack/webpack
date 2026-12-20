## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] =[13,14] name[15,24] )[24,25] {[26,27] }[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: FunctionDeclaration[0,28]
    id: Identifier[9,10] name="f"
    params: AssignmentPattern[11,24]
      left: Identifier[11,12] name="a"
      right: Identifier[15,24] name="arguments"
    body: BlockStatement[26,28]
```

## prints {"mode":"beautify"}: code

```
function f(a = arguments) {}
```

## prints {"mode":"minify"}: code

```
function f(a=arguments){}
```
