## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] this[21,25] .[25,26] name[26,30] =[31,32] function[33,41] ([42,43] name[43,46] )[46,47] {[48,49] return[58,64] !/~[65,66] !/~[66,67] ([67,68] name[68,71] ||[72,74] name[75,78] ==/!=/===/!==[79,82] num[83,84] )[84,85] ;[85,86] }[91,92] ;[92,93] }[94,95] end=96
```

## parses: tree

```
Program[0,96] sourceType="module"
  body: FunctionDeclaration[0,95]
    id: Identifier[9,12] name="foo"
    body: BlockStatement[15,95]
      body: ExpressionStatement[21,93]
        expression: AssignmentExpression[21,92] operator="="
          left: MemberExpression[21,30]
            object: ThisExpression[21,25]
            property: Identifier[26,30] name="$chk"
          right: FunctionExpression[33,92]
            params: Identifier[43,46] name="obj"
            body: BlockStatement[48,92]
              body: ReturnStatement[58,86]
                argument: UnaryExpression[65,85] prefix operator="!"
                  argument: UnaryExpression[66,85] prefix operator="!"
                    argument: LogicalExpression[68,84] operator="||"
                      left: Identifier[68,71] name="obj"
                      right: BinaryExpression[75,84] operator="==="
                        left: Identifier[75,78] name="obj"
                        right: Literal[83,84] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function foo() {
  this.$chk = function (obj) {
    return !!(obj || obj === 0);
  };
}
```

## prints {"mode":"minify"}: code

```
function foo(){this.$chk=function(obj){return!!(obj||obj===0)}}
```

## prints {"mode":"minify","compress":{"defaults":true,"passes":10},"mangle":false}: code

```
function foo(){this.$chk=function(obj){return!!(obj||0===obj)}}
```

## prints {"mode":"minify","compress":{"comparisons":false},"mangle":false}: code

```
function foo(){this.$chk=function(obj){return!!(obj||obj===0)}}
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function foo(){this.$chk=function(o){return!!(o||o===0)}}
```

## prints {"mode":"copy"}: code

```
function foo() {
    this.$chk = function (obj) {
        return !!(obj || obj === 0);
    };
}

```
