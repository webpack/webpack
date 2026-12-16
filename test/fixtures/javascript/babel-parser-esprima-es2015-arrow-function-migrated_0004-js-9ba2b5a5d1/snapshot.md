## tokenizes: tokens

```
name[0,1] =>[2,4] {[5,6] num[7,9] ;[9,10] }[11,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: ArrowFunctionExpression[0,12]
      params: Identifier[0,1] name="e"
      body: BlockStatement[5,12]
        body: ExpressionStatement[7,10]
          expression: Literal[7,9] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
(e) => {
  42;
};
```

## prints {"mode":"minify"}: code

```
e=>{42};
```

## prints {"mode":"copy"}: code

```
e => { 42; }

```
