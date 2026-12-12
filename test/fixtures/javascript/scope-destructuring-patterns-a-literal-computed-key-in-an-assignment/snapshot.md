## tokenizes: tokens

```
([0,1] {[1,2] [[3,4] string[4,7|5,6]="a" ][7,8] :[8,9] name[10,11] }[12,13] =[14,15] name[16,17] )[17,18] ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: AssignmentExpression[1,17] operator="="
      left: ObjectPattern[1,13]
        properties: Property[3,11] computed kind="init"
          key: Literal[4,7] value="a" raw="'a'"
          value: Identifier[10,11] name="b"
      right: Identifier[16,17] name="c"
```

## prints {"mode":"beautify"}: code

```
({ ["a"]: b } = c);
```

## prints {"mode":"minify"}: code

```
({["a"]:b}=c);
```

## prints {"mode":"copy"}: code

```
({ ['a']: b } = c);
```
