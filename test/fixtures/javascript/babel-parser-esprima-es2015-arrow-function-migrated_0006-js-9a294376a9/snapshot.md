## tokenizes: tokens

```
name[0,1] =>[2,4] {[5,6] name[7,12] :[12,13] num[14,16] }[17,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: ArrowFunctionExpression[0,18]
      params: Identifier[0,1] name="e"
      body: BlockStatement[5,18]
        body: LabeledStatement[7,16]
          label: Identifier[7,12] name="label"
          body: ExpressionStatement[14,16]
            expression: Literal[14,16] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
(e) => {
  label: 42;
};
```

## prints {"mode":"minify"}: code

```
e=>{label:42};
```

## prints {"mode":"copy"}: code

```
e => { label: 42 }

```
