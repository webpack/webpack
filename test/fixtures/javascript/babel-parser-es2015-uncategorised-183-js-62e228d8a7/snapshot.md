## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] :[4,5] name[6,7] ,[7,8] name[9,10] }[11,12] ,[12,13] [[14,15] name[15,16] ,[16,17] name[18,19] ][19,20] ,[20,21] ...[22,25] name[25,26] )[26,27] =>[28,30] {[31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,33]
    expression: ArrowFunctionExpression[0,33]
      params[0]: ObjectPattern[1,12]
        properties[0]: Property[3,7] kind="init"
          key: Identifier[3,4] name="a"
          value: Identifier[6,7] name="b"
        properties[1]: Property[9,10] shorthand kind="init"
          key: Identifier[9,10] name="c"
          value: Identifier[9,10] name="c"
      params[1]: ArrayPattern[14,20]
        elements[0]: Identifier[15,16] name="d"
        elements[1]: Identifier[18,19] name="e"
      params[2]: RestElement[22,26]
        argument: Identifier[25,26] name="f"
      body: BlockStatement[31,33]
```

## prints {"mode":"beautify"}: code

```
({ a: b, c }, [d, e], ...f) => {};
```

## prints {"mode":"minify"}: code

```
({a:b,c},[d,e],...f)=>{};
```

## prints {"mode":"copy"}: code

```
({ a: b, c }, [d, e], ...f) => {}
```
