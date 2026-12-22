## tokenizes: tokens

```
const[0,5] name[6,8] =[8,9] name[9,10] =>[10,12] name[12,13] ;[13,14] name[14,21] .[21,22] name[22,25] ([25,26] new[26,29] ([30,31] name[31,33] ([33,34] function[34,42] name[43,44] ([44,45] )[45,46] {[46,47] this[47,51] .[51,52] name[52,53] =[53,54] num[54,55] }[55,56] )[56,57] )[57,58] ([58,59] )[59,60] .[60,61] name[61,62] )[62,63] ;[63,64] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="const"
    declarations: VariableDeclarator[6,13]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[9,13] expression
        params: Identifier[9,10] name="x"
        body: Identifier[12,13] name="x"
  body[1]: ExpressionStatement[14,64]
    expression: CallExpression[14,63]
      callee: MemberExpression[14,25]
        object: Identifier[14,21] name="console"
        property: Identifier[22,25] name="log"
      arguments: MemberExpression[26,62]
        object: NewExpression[26,60]
          callee: CallExpression[31,57]
            callee: Identifier[31,33] name="id"
            arguments: FunctionExpression[34,56]
              id: Identifier[43,44] name="C"
              body: BlockStatement[46,56]
                body: ExpressionStatement[47,55]
                  expression: AssignmentExpression[47,55] operator="="
                    left: MemberExpression[47,53]
                      object: ThisExpression[47,51]
                      property: Identifier[52,53] name="x"
                    right: Literal[54,55] value=2 raw="2"
        property: Identifier[61,62] name="x"
```

## prints {"mode":"beautify"}: code

```
const id = (x) => x;
console.log(
  (
    new (id(
      function C() {
        this.x = 2;
      }
    ))()
  ).x
);
```

## prints {"mode":"minify"}: code

```
const id=x=>x;console.log((new(id(function C(){this.x=2}))).x);
```

## prints {"compress":{"defaults":false,"evaluate":true,"inline":true,"reduce_vars":true,"side_effects":true,"unused":true,"toplevel":true},"mangle":false,"module":false,"mode":"minify","ecma":2020}: code

```
console.log((new function(){this.x=2}).x);
```

## prints {"mode":"copy"}: code

```
const id=x=>x;console.log(new (id(function C(){this.x=2}))().x);

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"ecma":2020}: code

```
console.log((new function(){this.x=2}).x);
```
