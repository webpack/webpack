## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,15] )[15,16] {[17,18] name[19,23] .[23,24] name[24,27] =[28,29] function[30,38] ([39,40] )[40,41] {[42,43] return[44,50] num[51,53] ;[53,54] }[55,56] ;[56,57] name[58,65] .[65,66] name[66,69] ([69,70] name[70,74] .[74,75] name[75,78] ([78,79] +/-[79,80] num[80,81] )[81,82] )[82,83] ;[83,84] }[85,86] )[86,87] ([87,88] {[88,89] }[89,90] )[90,91] ;[91,92] name[93,100] .[100,101] name[101,104] ([104,105] name[105,109] .[109,110] name[110,113] ([113,114] +/-[114,115] num[115,116] )[116,117] )[117,118] ;[118,119] end=120
```

## parses: tree

```
Program[0,120] sourceType="module"
  body[0]: ExpressionStatement[0,92]
    expression: CallExpression[0,91]
      callee: FunctionExpression[1,86]
        params: Identifier[11,15] name="Math"
        body: BlockStatement[17,86]
          body[0]: ExpressionStatement[19,57]
            expression: AssignmentExpression[19,56] operator="="
              left: MemberExpression[19,27]
                object: Identifier[19,23] name="Math"
                property: Identifier[24,27] name="abs"
              right: FunctionExpression[30,56]
                body: BlockStatement[42,56]
                  body: ReturnStatement[44,54]
                    argument: Literal[51,53] value=99 raw="99"
          body[1]: ExpressionStatement[58,84]
            expression: CallExpression[58,83]
              callee: MemberExpression[58,69]
                object: Identifier[58,65] name="console"
                property: Identifier[66,69] name="log"
              arguments: CallExpression[70,82]
                callee: MemberExpression[70,78]
                  object: Identifier[70,74] name="Math"
                  property: Identifier[75,78] name="abs"
                arguments: UnaryExpression[79,81] prefix operator="-"
                  argument: Literal[80,81] value=1 raw="1"
      arguments: ObjectExpression[88,90]
  body[1]: ExpressionStatement[93,119]
    expression: CallExpression[93,118]
      callee: MemberExpression[93,104]
        object: Identifier[93,100] name="console"
        property: Identifier[101,104] name="log"
      arguments: CallExpression[105,117]
        callee: MemberExpression[105,113]
          object: Identifier[105,109] name="Math"
          property: Identifier[110,113] name="abs"
        arguments: UnaryExpression[114,116] prefix operator="-"
          argument: Literal[115,116] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  function (Math) {
    Math.abs = function () {
      return 99;
    };
    console.log(Math.abs(-1));
  }
)({});
console.log(Math.abs(-1));
```

## prints {"mode":"minify"}: code

```
(function(Math){Math.abs=function(){return 99};console.log(Math.abs(-1))})({});console.log(Math.abs(-1));
```

## prints {"mode":"copy"}: code

```
(function (Math) { Math.abs = function () { return 99; }; console.log(Math.abs(-1)); })({}); console.log(Math.abs(-1));

```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":false,"sourceType":"script"}: code

```
!function(Math){Math.abs=function(){return 99},console.log(Math.abs(-1))}({}),console.log(1);
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":true,"sourceType":"script"}: code

```
!function(o){o.abs=function(){return 99},console.log(o.abs(-1))}({}),console.log(1);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"sourceType":"script"}: code

```
!function(Math){Math.abs=function(){return 99},console.log(Math.abs(-1))}({}),console.log(1);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true,"sourceType":"script"}: code

```
!function(o){o.abs=function(){return 99},console.log(o.abs(-1))}({}),console.log(1);
```
