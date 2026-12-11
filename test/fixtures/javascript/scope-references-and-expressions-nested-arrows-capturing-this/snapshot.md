## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[15,21] ([22,23] )[23,24] =>[25,27] ([28,29] )[29,30] =>[31,33] this[34,38] ;[38,39] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,41]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,41]
      body: ReturnStatement[15,39]
        argument: ArrowFunctionExpression[22,38] expression
          body: ArrowFunctionExpression[28,38] expression
            body: ThisExpression[34,38]
```

## prints {"mode":"beautify"}: code

```
function f() {
  return () => () => this;
}
```

## prints {"mode":"minify"}: code

```
function f(){return()=>()=>this}
```

## prints {"mode":"copy"}: code

```
function f() { return () => () => this; }
```
