## blanks: code

```
f    = x;
(f   ) = x;
(f   )++;
[f   ] = x;
({ a: f    } = x);

```

## writes TypeScript's nodes: tree

```
Program[0,63] sourceType="module"
  body[0]: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,8] operator="="
      left: TSInstantiationExpression[0,4]
        expression: Identifier[0,1] name="f"
        typeArguments: TSTypeParameterInstantiation[1,4]
          params: TSTypeReference[2,3]
            typeName: Identifier[2,3] name="T"
      right: Identifier[7,8] name="x"
  body[1]: ExpressionStatement[10,21]
    expression: AssignmentExpression[10,20] operator="="
      left: TSInstantiationExpression[11,15]
        expression: Identifier[11,12] name="f"
        typeArguments: TSTypeParameterInstantiation[12,15]
          params: TSTypeReference[13,14]
            typeName: Identifier[13,14] name="T"
      right: Identifier[19,20] name="x"
  body[2]: ExpressionStatement[22,31]
    expression: UpdateExpression[22,30] operator="++"
      argument: TSInstantiationExpression[23,27]
        expression: Identifier[23,24] name="f"
        typeArguments: TSTypeParameterInstantiation[24,27]
          params: TSTypeReference[25,26]
            typeName: Identifier[25,26] name="T"
  body[3]: ExpressionStatement[32,43]
    expression: AssignmentExpression[32,42] operator="="
      left: ArrayPattern[32,38]
        elements: TSInstantiationExpression[33,37]
          expression: Identifier[33,34] name="f"
          typeArguments: TSTypeParameterInstantiation[34,37]
            params: TSTypeReference[35,36]
              typeName: Identifier[35,36] name="T"
      right: Identifier[41,42] name="x"
  body[4]: ExpressionStatement[44,62]
    expression: AssignmentExpression[45,60] operator="="
      left: ObjectPattern[45,56]
        properties: Property[47,54] kind="init"
          key: Identifier[47,48] name="a"
          value: TSInstantiationExpression[50,54]
            expression: Identifier[50,51] name="f"
            typeArguments: TSTypeParameterInstantiation[51,54]
              params: TSTypeReference[52,53]
                typeName: Identifier[52,53] name="T"
      right: Identifier[59,60] name="x"
```

## tokenizes: tokens

```
name[0,1] =[5,6] name[7,8] ;[8,9] ([10,11] name[11,12] )[15,16] =[17,18] name[19,20] ;[20,21] ([22,23] name[23,24] )[27,28] ++/--[28,30] ;[30,31] [[32,33] name[33,34] ][37,38] =[39,40] name[41,42] ;[42,43] ([44,45] {[45,46] name[47,48] :[48,49] name[50,51] }[55,56] =[57,58] name[59,60] )[60,61] ;[61,62] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body[0]: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,8] operator="="
      left: Identifier[0,1] name="f"
      right: Identifier[7,8] name="x"
  body[1]: ExpressionStatement[10,21]
    expression: AssignmentExpression[10,20] operator="="
      left: Identifier[11,12] name="f"
      right: Identifier[19,20] name="x"
  body[2]: ExpressionStatement[22,31]
    expression: UpdateExpression[22,30] operator="++"
      argument: Identifier[23,24] name="f"
  body[3]: ExpressionStatement[32,43]
    expression: AssignmentExpression[32,42] operator="="
      left: ArrayPattern[32,38]
        elements: Identifier[33,34] name="f"
      right: Identifier[41,42] name="x"
  body[4]: ExpressionStatement[44,62]
    expression: AssignmentExpression[45,60] operator="="
      left: ObjectPattern[45,56]
        properties: Property[47,51] kind="init"
          key: Identifier[47,48] name="a"
          value: Identifier[50,51] name="f"
      right: Identifier[59,60] name="x"
```

## prints {"mode":"beautify"}: code

```
f = x;
f = x;
f++;
[f] = x;
({ a: f } = x);
```

## prints {"mode":"minify"}: code

```
f=x;f=x;f++;[f]=x;({a:f}=x);
```

## prints {"mode":"copy"}: code

```
f    = x;
(f   ) = x;
(f   )++;
[f   ] = x;
({ a: f    } = x);

```

## prints {"typescript":true,"mode":"beautify"}: code

```
(f<T>) = x;
(f<T>) = x;
(f<T>)++;
[f<T>] = x;
({ a: f<T> } = x);
```

## prints {"typescript":true,"mode":"minify"}: code

```
(f<T>)=x;(f<T>)=x;(f<T>)++;[f<T>]=x;({a:f<T>}=x);
```
