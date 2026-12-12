## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] num[3,8]=null ,[8,9] +/-[9,10] num[10,15]=null ,[15,16] name[16,17] /[17,18] num[18,23]=null ,[23,24] {[24,25] [[25,26] num[26,31]=null ][31,32] :[32,33] num[33,34] }[34,35] ,[35,36] name[36,44] ,[44,45] num[45,46] *[46,47] string[47,50|48,49]="a" ,[50,51] num[51,52] /[52,53] num[53,54] *[54,55] num[55,56] ][56,57] ;[57,58] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: ExpressionStatement[0,58]
    expression: AssignmentExpression[0,57] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,57]
        elements[0]: Literal[3,8] value=null raw="1e400"
        elements[1]: UnaryExpression[9,15] prefix operator="-"
          argument: Literal[10,15] value=null raw="1e400"
        elements[2]: BinaryExpression[16,23] operator="/"
          left: Identifier[16,17] name="a"
          right: Literal[18,23] value=null raw="1e400"
        elements[3]: ObjectExpression[24,35]
          properties: Property[25,34] computed kind="init"
            key: Literal[26,31] value=null raw="1e400"
            value: Literal[33,34] value=1 raw="1"
        elements[4]: Identifier[36,44] name="Infinity"
        elements[5]: BinaryExpression[45,50] operator="*"
          left: Literal[45,46] value=2 raw="2"
          right: Literal[47,50] value="a" raw="\"a\""
        elements[6]: BinaryExpression[51,56] operator="*"
          left: BinaryExpression[51,54] operator="/"
            left: Literal[51,52] value=3 raw="3"
            right: Literal[53,54] value=0 raw="0"
          right: Literal[55,56] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
x = [1 / 0, -1 / 0, a / (1 / 0), { [1 / 0]: 1 }, Infinity, 2 * "a", 3 / 0 * 2];
```

## prints {"mode":"minify"}: code

```
x=[1/0,-1/0,a/(1/0),{[1/0]:1},Infinity,2*"a",3/0*2];
```

## prints {"mode":"beautify","compress":{}}: code

```
x = [1 / 0, -1 / 0, a / (1 / 0), { [1 / 0]: 1 }, 1 / 0, NaN, 1 / 0];
```

## prints {"mode":"copy"}: code

```
x=[1e400,-1e400,a/1e400,{[1e400]:1},Infinity,2*"a",3/0*2];
```
