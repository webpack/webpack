## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] {[3,4] ...[4,7] ([7,8] ([8,9] )[9,10] =>[10,12] {[12,13] }[13,14] )[14,15] ([15,16] )[16,17] comment[17,25|19,23|17,19]/* }[25,26] ,[26,27] comment[27,35|29,33|27,29]/* string[35,39|36,38]="ab" .[39,40] name[40,46] ([46,47] num[47,48] )[48,49] ][49,50] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: ExpressionStatement[0,50]
    expression: AssignmentExpression[0,50] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,50]
        elements[0]: ObjectExpression[3,26]
          properties: SpreadElement[4,17]
            argument: CallExpression[7,17]
              callee: ArrowFunctionExpression[8,14]
                body: BlockStatement[12,14]
        elements[1]: CallExpression[35,49]
          callee: MemberExpression[35,46]
            object: Literal[35,39] value="ab" raw="\"ab\""
            property: Identifier[40,46] name="charAt"
          arguments: Literal[47,48] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
x = [{ ...(() => {})() }, "ab".charAt(0)];
```

## prints {"mode":"minify"}: code

```
x=[{...(()=>{})()},"ab".charAt(0)];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[{...(()=>{})()/*! c */},/*! c */"ab".charAt(0)];
```

## prints {"mode":"copy"}: code

```
x=[{...(()=>{})()/*! c */},/*! c */"ab".charAt(0)]

```
