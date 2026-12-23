## tokenizes: tokens

```
([0,1] num[1,2] ,[2,3] name[4,8] )[8,9] ([9,10] string[10,64|11,63]="Array.prototype.toString=function(){return 'length'}" )[64,65] ;[65,66] function[67,75] name[76,80] ([80,81] name[81,86] )[86,87] {[88,89] name[90,97] .[97,98] name[98,101] ([101,102] name[102,107] )[107,108] ;[108,109] }[110,111] name[112,116] ([116,117] [[117,118] ][118,119] [[119,120] [[120,121] ][121,122] ][122,123] )[123,124] ;[124,125] name[126,130] ([130,131] [[131,132] ][132,133] [[133,134] [[134,135] ][135,136] ][136,137] )[137,138] ;[138,139] end=140
```

## parses: tree

```
Program[0,140] sourceType="module"
  body[0]: ExpressionStatement[0,66]
    expression: CallExpression[0,65]
      callee: SequenceExpression[1,8]
        expressions[0]: Literal[1,2] value=0 raw="0"
        expressions[1]: Identifier[4,8] name="eval"
      arguments: Literal[10,64] value="Array.prototype.toString=function(){return 'length'}" raw="\"Array.prototype.toString=function(){return 'length'}\""
  body[1]: FunctionDeclaration[67,111]
    id: Identifier[76,80] name="take"
    params: Identifier[81,86] name="value"
    body: BlockStatement[88,111]
      body: ExpressionStatement[90,109]
        expression: CallExpression[90,108]
          callee: MemberExpression[90,101]
            object: Identifier[90,97] name="console"
            property: Identifier[98,101] name="log"
          arguments: Identifier[102,107] name="value"
  body[2]: ExpressionStatement[112,125]
    expression: CallExpression[112,124]
      callee: Identifier[112,116] name="take"
      arguments: MemberExpression[117,123] computed
        object: ArrayExpression[117,119]
        property: ArrayExpression[120,122]
  body[3]: ExpressionStatement[126,139]
    expression: CallExpression[126,138]
      callee: Identifier[126,130] name="take"
      arguments: MemberExpression[131,137] computed
        object: ArrayExpression[131,133]
        property: ArrayExpression[134,136]
```

## prints {"mode":"beautify"}: code

```
(0, eval)("Array.prototype.toString=function(){return 'length'}");
function take(value) {
  console.log(value);
}
take([][[]]);
take([][[]]);
```

## prints {"mode":"minify"}: code

```
(0,eval)("Array.prototype.toString=function(){return 'length'}");function take(value){console.log(value)}take([][[]]);take([][[]]);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function take(value){console.log(value)}(0,eval)("Array.prototype.toString=function(){return 'length'}"),take([][[]]),take([][[]]);
```

## prints {"mode":"copy"}: code

```
(0, eval)("Array.prototype.toString=function(){return 'length'}");
function take(value) { console.log(value); }
take([][[]]);
take([][[]]);

```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function take(t){console.log(t)}(0,eval)("Array.prototype.toString=function(){return 'length'}"),take([][[]]),take([][[]]);
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{},"mangle":true}: code

```
function t(t){console.log(t)}(0,eval)("Array.prototype.toString=function(){return 'length'}"),t([][[]]),t([][[]]);
```
