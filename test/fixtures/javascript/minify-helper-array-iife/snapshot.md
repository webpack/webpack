## tokenizes: tokens

```
([9,10] function[10,18] ([18,19] )[19,20] {[21,22] function[35,43] name[44,47] ([47,48] )[48,49] {[50,51] return[68,74] num[75,78] ;[78,79] }[92,93] function[106,114] name[115,118] ([118,119] )[119,120] {[121,122] return[139,145] [[146,147] name[147,150] ][150,151] .[151,152] name[152,158] ([158,159] [[159,160] num[160,161] ][161,162] )[162,163] ;[163,164] }[177,178] var[191,194] name[195,196] =[197,198] [[199,200] name[200,203] ([203,204] )[204,205] ,[205,206] name[207,210] ([210,211] )[211,212] ][212,213] ;[213,214] name[227,234] .[234,235] name[235,238] ([238,239] name[239,240] [[240,241] num[241,242] ][242,243] [[243,244] num[244,245] ][245,246] ==/!=/===/!==[247,250] name[251,252] [[252,253] num[253,254] ][254,255] [[255,256] num[256,257] ][257,258] ,[258,259] name[260,261] [[261,262] num[262,263] ][263,264] [[264,265] num[265,266] ][266,267] ([267,268] )[268,269] )[269,270] ;[270,271] }[280,281] )[281,282] ([282,283] )[283,284] ;[284,285] end=290
```

## parses: tree

```
Program[0,290] sourceType="module"
  body: ExpressionStatement[9,285]
    expression: CallExpression[9,284]
      callee: FunctionExpression[10,281]
        body: BlockStatement[21,281]
          body[0]: FunctionDeclaration[35,93]
            id: Identifier[44,47] name="Foo"
            body: BlockStatement[50,93]
              body: ReturnStatement[68,79]
                argument: Literal[75,78] value=123 raw="123"
          body[1]: FunctionDeclaration[106,178]
            id: Identifier[115,118] name="bar"
            body: BlockStatement[121,178]
              body: ReturnStatement[139,164]
                argument: CallExpression[146,163]
                  callee: MemberExpression[146,158]
                    object: ArrayExpression[146,151]
                      elements: Identifier[147,150] name="Foo"
                    property: Identifier[152,158] name="concat"
                  arguments: ArrayExpression[159,162]
                    elements: Literal[160,161] value=2 raw="2"
          body[2]: VariableDeclaration[191,214] kind="var"
            declarations: VariableDeclarator[195,213]
              id: Identifier[195,196] name="a"
              init: ArrayExpression[199,213]
                elements[0]: CallExpression[200,205]
                  callee: Identifier[200,203] name="bar"
                elements[1]: CallExpression[207,212]
                  callee: Identifier[207,210] name="bar"
          body[3]: ExpressionStatement[227,271]
            expression: CallExpression[227,270]
              callee: MemberExpression[227,238]
                object: Identifier[227,234] name="console"
                property: Identifier[235,238] name="log"
              arguments[0]: BinaryExpression[239,258] operator="==="
                left: MemberExpression[239,246] computed
                  object: MemberExpression[239,243] computed
                    object: Identifier[239,240] name="a"
                    property: Literal[241,242] value=0 raw="0"
                  property: Literal[244,245] value=0 raw="0"
                right: MemberExpression[251,258] computed
                  object: MemberExpression[251,255] computed
                    object: Identifier[251,252] name="a"
                    property: Literal[253,254] value=1 raw="1"
                  property: Literal[256,257] value=0 raw="0"
              arguments[1]: CallExpression[260,269]
                callee: MemberExpression[260,267] computed
                  object: MemberExpression[260,264] computed
                    object: Identifier[260,261] name="a"
                    property: Literal[262,263] value=0 raw="0"
                  property: Literal[265,266] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function Foo() {
      return 123;
    }
    function bar() {
      return [Foo].concat([2]);
    }
    var a = [bar(), bar()];
    console.log(a[0][0] === a[1][0], a[0][0]());
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function Foo(){return 123}function bar(){return[Foo].concat([2])}var a=[bar(),bar()];console.log(a[0][0]===a[1][0],a[0][0]())})();
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020,"mode":"minify"}: code

```
(function(){function n(){return 123}function o(){return[n,2]}var c=[o(),o()];console.log(c[0][0]===c[1][0],c[0][0]())})();
```

## prints {"mode":"copy"}: code

```

        (function() {
            function Foo() {
                return 123;
            }
            function bar() {
                return [Foo].concat([2]);
            }
            var a = [bar(), bar()];
            console.log(a[0][0] === a[1][0], a[0][0]());
        })();
    
```
