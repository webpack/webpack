## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] [[6,7] string[7,18|8,17]="__proto__" ][18,19] :[19,20] num[21,22] ,[22,23] name[24,33] :[33,34] num[35,36] }[37,38] ;[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[0,39]
    expression: AssignmentExpression[0,38] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,38]
        properties[0]: Property[6,22] computed kind="init"
          key: Literal[7,18] value="__proto__" raw="'__proto__'"
          value: Literal[21,22] value=1 raw="1"
        properties[1]: Property[24,36] kind="init"
          key: Identifier[24,33] name="__proto__"
          value: Literal[35,36] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
x = { ["__proto__"]: 1, __proto__: 2 };
```

## prints {"mode":"minify"}: code

```
x={["__proto__"]:1,__proto__:2};
```

## prints {"mode":"copy"}: code

```
x = { ['__proto__']: 1, __proto__: 2 };
```
