## tokenizes: tokens

```
name[0,6] .[6,7] name[7,14] =[15,16] comment[17,59|19,57|17,19]/* ([60,61] {[61,62] name[65,70] :[70,71] num[72,76] ,[76,77] }[78,79] )[79,80] ;[80,81] end=82
```

## parses: tree

```
Program[0,82] sourceType="module"
  body: ExpressionStatement[0,81]
    expression: AssignmentExpression[0,80] operator="="
      left: MemberExpression[0,14]
        object: Identifier[0,6] name="module"
        property: Identifier[7,14] name="exports"
      right: ObjectExpression[61,79]
        properties: Property[65,76] kind="init"
          key: Identifier[65,70] name="hello"
          value: Literal[72,76] value=1337 raw="1337"
```

## prints {"mode":"beautify"}: code

```
module.exports = {
  hello: 1337,
};
```

## prints {"mode":"minify"}: code

```
module.exports={hello:1337};
```

## prints {"mode":"copy"}: code

```
module.exports = /** @satisfies {Record<string, string>} */ ({
  hello: 1337,
});

```
