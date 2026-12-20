## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] ([15,16] )[16,17] =>[18,20] new[21,24] .[24,25] name[25,31] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,33]
      body: ExpressionStatement[15,31]
        expression: ArrowFunctionExpression[15,31] expression
          body: MetaProperty[21,31]
            meta: Identifier[21,24] name="new"
            property: Identifier[25,31] name="target"
```

## prints {"mode":"beautify"}: code

```
function f() {
  () => new.target;
}
```

## prints {"mode":"minify"}: code

```
function f(){()=>new.target}
```

## prints {"mode":"copy"}: code

```
function f() { () => new.target }
```
