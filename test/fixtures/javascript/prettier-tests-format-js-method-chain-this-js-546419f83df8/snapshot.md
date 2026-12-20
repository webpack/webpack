## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] this[12,16] .[16,17] name[17,28] .[31,32] name[32,38] ([38,39] this[39,43] .[43,44] name[44,54] .[54,55] name[55,61] ([61,62] this[62,66] .[66,67] name[67,76] )[76,77] )[77,78] .[81,82] name[82,88] ([88,89] name[89,90] =>[91,93] name[94,95] .[95,96] name[96,104] )[104,105] ;[105,106] end=107
```

## parses: tree

```
Program[0,107] sourceType="module"
  body: VariableDeclaration[0,106] kind="const"
    declarations: VariableDeclarator[6,105]
      id: Identifier[6,9] name="sel"
      init: CallExpression[12,105]
        callee: MemberExpression[12,88]
          object: CallExpression[12,78]
            callee: MemberExpression[12,38]
              object: MemberExpression[12,28]
                object: ThisExpression[12,16]
                property: Identifier[17,28] name="connections"
              property: Identifier[32,38] name="concat"
            arguments: CallExpression[39,77]
              callee: MemberExpression[39,61]
                object: MemberExpression[39,54]
                  object: ThisExpression[39,43]
                  property: Identifier[44,54] name="activities"
                property: Identifier[55,61] name="concat"
              arguments: MemberExpression[62,76]
                object: ThisExpression[62,66]
                property: Identifier[67,76] name="operators"
          property: Identifier[82,88] name="filter"
        arguments: ArrowFunctionExpression[89,104] expression
          params: Identifier[89,90] name="x"
          body: MemberExpression[94,104]
            object: Identifier[94,95] name="x"
            property: Identifier[96,104] name="selected"
```

## prints {"mode":"beautify"}: code

```
const sel =
  this.connections.concat(this.activities.concat(this.operators)).filter(
    (x) => x.selected
  );
```

## prints {"mode":"minify"}: code

```
const sel=this.connections.concat(this.activities.concat(this.operators)).filter(x=>x.selected);
```

## prints {"mode":"copy"}: code

```
const sel = this.connections
  .concat(this.activities.concat(this.operators))
  .filter(x => x.selected);

```
