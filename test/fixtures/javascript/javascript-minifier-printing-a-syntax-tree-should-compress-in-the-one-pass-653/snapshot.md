## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] name[3,13] ([13,14] string[14,17|15,16]="x" )[17,18] ,[18,19] string[19,23|20,22]="xy" .[23,24] name[24,34] ([34,35] num[35,36] )[36,37] ,[37,38] +/-[38,39] string[39,42|40,41]="a" ,[42,43] string[43,46|44,45]="a" *[46,47] num[47,48] ,[48,49] name[49,57] ([57,58] string[58,60|59,59]="" )[60,61] ][61,62] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body: ExpressionStatement[0,62]
    expression: AssignmentExpression[0,62] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,62]
        elements[0]: CallExpression[3,18]
          callee: Identifier[3,13] name="parseFloat"
          arguments: Literal[14,17] value="x" raw="\"x\""
        elements[1]: CallExpression[19,37]
          callee: MemberExpression[19,34]
            object: Literal[19,23] value="xy" raw="\"xy\""
            property: Identifier[24,34] name="charCodeAt"
          arguments: Literal[35,36] value=5 raw="5"
        elements[2]: UnaryExpression[38,42] prefix operator="+"
          argument: Literal[39,42] value="a" raw="\"a\""
        elements[3]: BinaryExpression[43,48] operator="*"
          left: Literal[43,46] value="a" raw="\"a\""
          right: Literal[47,48] value=2 raw="2"
        elements[4]: CallExpression[49,61]
          callee: Identifier[49,57] name="parseInt"
          arguments: Literal[58,60] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
x = [parseFloat("x"), "xy".charCodeAt(5), +"a", "a" * 2, parseInt("")];
```

## prints {"mode":"minify"}: code

```
x=[parseFloat("x"),"xy".charCodeAt(5),+"a","a"*2,parseInt("")];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[0/0,0/0,NaN,NaN,0/0];
```

## prints {"mode":"copy"}: code

```
x=[parseFloat("x"),"xy".charCodeAt(5),+"a","a"*2,parseInt("")]
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"nativeArrayNaN"}}: code

```
x=[NaN,NaN,NaN,NaN,NaN];
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"nativeArrayNaN"}}: check

```
{"profiles":95,"nativeProfiles":171,"actualScript":47,"actualModule":48,"maps":95,"recovered":true,"sharedReadRefused":true}
```
