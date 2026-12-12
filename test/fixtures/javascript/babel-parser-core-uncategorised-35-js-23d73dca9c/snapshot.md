## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,9] string[10,17|11,16]="undef" ([17,18] )[18,19] {[20,21] }[21,22] }[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: AssignmentExpression[0,24] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,24]
        properties: Property[6,22] kind="get"
          key: Literal[10,17] value="undef" raw="\"undef\""
          value: FunctionExpression[17,22]
            body: BlockStatement[20,22]
```

## prints {"mode":"beautify"}: code

```
x = { get undef() {} };
```

## prints {"mode":"minify"}: code

```
x={get undef(){}};
```

## prints {"mode":"copy"}: code

```
x = { get "undef"() {} }
```
