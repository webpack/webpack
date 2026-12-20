## tokenizes: tokens

```
([0,1] name[1,2] ,[2,3] name[4,5] )[5,6] =>[7,9] {[10,11] num[12,14] ;[14,15] }[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: ArrowFunctionExpression[0,17]
      params[0]: Identifier[1,2] name="a"
      params[1]: Identifier[4,5] name="b"
      body: BlockStatement[10,17]
        body: ExpressionStatement[12,15]
          expression: Literal[12,14] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
(a, b) => {
  42;
};
```

## prints {"mode":"minify"}: code

```
(a,b)=>{42};
```

## prints {"mode":"copy"}: code

```
(a, b) => { 42; }

```
