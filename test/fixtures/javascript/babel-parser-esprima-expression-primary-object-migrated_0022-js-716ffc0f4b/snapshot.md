## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,9] string[10,16|11,15]="null" ([16,17] name[17,18] )[18,19] {[20,21] name[22,28] =[29,30] name[31,32] }[33,34] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExpressionStatement[0,36]
    expression: AssignmentExpression[0,36] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,36]
        properties: Property[6,34] kind="set"
          key: Literal[10,16] value="null" raw="\"null\""
          value: FunctionExpression[16,34]
            params: Identifier[17,18] name="w"
            body: BlockStatement[20,34]
              body: ExpressionStatement[22,32]
                expression: AssignmentExpression[22,32] operator="="
                  left: Identifier[22,28] name="m_null"
                  right: Identifier[31,32] name="w"
```

## prints {"mode":"beautify"}: code

```
x =
  {
    set null(w) {
      m_null = w;
    }
  };
```

## prints {"mode":"minify"}: code

```
x={set null(w){m_null=w}};
```

## prints {"mode":"copy"}: code

```
x = { set "null"(w) { m_null = w } }
```
