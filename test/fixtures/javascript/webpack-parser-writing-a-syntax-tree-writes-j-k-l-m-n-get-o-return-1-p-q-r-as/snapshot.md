## tokenizes: tokens

```
([0,1] {[1,2] ...[3,6] name[6,7] ,[7,8] name[9,10] ,[10,11] [[12,13] name[13,14] ][14,15] :[15,16] name[17,18] ,[18,19] name[20,21] ([21,22] )[22,23] {[24,25] }[25,26] ,[26,27] name[28,31] name[32,33] ([33,34] )[34,35] {[36,37] return[38,44] num[45,46] }[47,48] }[49,50] )[50,51] ;[51,52] [[53,54] ,[54,55] name[56,57] ,[57,58] ...[59,62] name[62,63] ][63,64] =[65,66] name[67,68] ;[68,69] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body[0]: ExpressionStatement[0,52]
    expression: ObjectExpression[1,50]
      properties[0]: SpreadElement[3,7]
        argument: Identifier[6,7] name="j"
      properties[1]: Property[9,10] shorthand kind="init"
        key: Identifier[9,10] name="k"
        value: Identifier[9,10] name="k"
      properties[2]: Property[12,18] computed kind="init"
        key: Identifier[13,14] name="l"
        value: Identifier[17,18] name="m"
      properties[3]: Property[20,26] method kind="init"
        key: Identifier[20,21] name="n"
        value: FunctionExpression[21,26]
          body: BlockStatement[24,26]
      properties[4]: Property[28,48] kind="get"
        key: Identifier[32,33] name="o"
        value: FunctionExpression[33,48]
          body: BlockStatement[36,48]
            body: ReturnStatement[38,46]
              argument: Literal[45,46] value=1 raw="1"
  body[1]: ExpressionStatement[53,69]
    expression: AssignmentExpression[53,68] operator="="
      left: ArrayPattern[53,64]
        elements[0]: null
        elements[1]: Identifier[56,57] name="p"
        elements[2]: RestElement[59,63]
          argument: Identifier[62,63] name="q"
      right: Identifier[67,68] name="r"
```

## prints {"mode":"beautify"}: code

```
(
  {
    ...j,
    k: k,
    [l]: m,
    n() {},
    get o() {
      return 1;
    }
  }
);
[, p, ...q] = r;
```

## prints {"mode":"minify"}: code

```
({...j,k:k,[l]:m,n(){},get o(){return 1}});[,p,...q]=r;
```

## prints {"mode":"copy"}: code

```
({ ...j, k, [l]: m, n() {}, get o() { return 1 } }); [, p, ...q] = r;
```
