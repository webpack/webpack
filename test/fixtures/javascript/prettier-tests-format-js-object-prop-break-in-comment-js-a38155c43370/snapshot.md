## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] return[19,25] {[26,27] comment[32,66|34,66|32,34]// name[71,74] :[74,75] name[76,79] ([79,80] )[80,81] +/-[82,83] num[84,85] }[88,89] ;[89,90] }[91,92] end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body: FunctionDeclaration[0,92]
    id: Identifier[9,12] name="foo"
    body: BlockStatement[15,92]
      body: ReturnStatement[19,90]
        argument: ObjectExpression[26,89]
          properties: Property[71,85] kind="init"
            key: Identifier[71,74] name="bar"
            value: BinaryExpression[76,85] operator="+"
              left: CallExpression[76,81]
                callee: Identifier[76,79] name="baz"
              right: Literal[84,85] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function foo() {
  return {
    bar: baz() + 1,
  };
}
```

## prints {"mode":"minify"}: code

```
function foo(){return{bar:baz()+1}}
```

## prints {"mode":"copy"}: code

```
function foo() {
  return {
    // this comment causes the problem
    bar: baz() + 1
  };
}

```
