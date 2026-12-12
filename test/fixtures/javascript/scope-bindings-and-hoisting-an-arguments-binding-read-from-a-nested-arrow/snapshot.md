## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[15,21] ([22,23] )[23,24] =>[25,27] name[28,37] ;[37,38] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,40]
      body: ReturnStatement[15,38]
        argument: ArrowFunctionExpression[22,37] expression
          body: Identifier[28,37] name="arguments"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return () => arguments;
}
```

## prints {"mode":"minify"}: code

```
function f(){return()=>arguments}
```

## prints {"mode":"copy"}: code

```
function f() { return () => arguments; }
```
