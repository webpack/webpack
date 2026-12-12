## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[15,21] ([22,23] )[23,24] =>[25,27] new[28,31] .[31,32] name[32,38] }[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="A"
    body: BlockStatement[13,40]
      body: ReturnStatement[15,38]
        argument: ArrowFunctionExpression[22,38] expression
          body: MetaProperty[28,38]
            meta: Identifier[28,31] name="new"
            property: Identifier[32,38] name="target"
```

## prints {"mode":"beautify"}: code

```
function A() {
  return () => new.target;
}
```

## prints {"mode":"minify"}: code

```
function A(){return()=>new.target}
```

## prints {"mode":"copy"}: code

```
function A() { return () => new.target }

```
