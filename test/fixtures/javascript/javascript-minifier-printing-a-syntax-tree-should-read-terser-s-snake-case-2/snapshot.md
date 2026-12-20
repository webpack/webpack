## tokenizes: tokens

```
name[0,1] .[1,2] name[2,8] =[9,10] num[11,12] ;[12,13] name[14,15] [[15,16] string[16,25|17,24]="zzRight" ][25,26] =[27,28] num[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,12] operator="="
      left: MemberExpression[0,8]
        object: Identifier[0,1] name="a"
        property: Identifier[2,8] name="zzLeft"
      right: Literal[11,12] value=1 raw="1"
  body[1]: ExpressionStatement[14,30]
    expression: AssignmentExpression[14,30] operator="="
      left: MemberExpression[14,26] computed
        object: Identifier[14,15] name="a"
        property: Literal[16,25] value="zzRight" raw="\"zzRight\""
      right: Literal[29,30] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
a.zzLeft = 1;
a["zzRight"] = 2;
```

## prints {"mode":"minify"}: code

```
a.zzLeft=1;a["zzRight"]=2;
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":{"regexp":"^zz"},"keepQuoted":true}}}: code

```
a.zzLeft=1,a.zzRight=2;
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":{"regexp":"^zz"},"keep_quoted":true}}}: code

```
a.zzLeft=1,a.zzRight=2;
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":{"regexp":"^zz"}}}}: code

```
a.zzLeft=1,a.i=2;
```

## prints {"mode":"copy"}: code

```
a.zzLeft = 1; a["zzRight"] = 2
```
