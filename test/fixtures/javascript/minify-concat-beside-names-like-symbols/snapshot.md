## tokenizes: tokens

```
comment[0,76|2,76|0,2]// name[77,82] .[82,83] name[83,90] =[91,92] num[93,94] ;[94,95] name[96,101] .[101,102] name[102,111] .[111,112] name[112,130] =[131,132] false[133,138] ;[138,139] name[140,147] .[147,148] name[148,151] ([151,152] [[152,153] num[153,154] ,[154,155] num[156,157] ][157,158] .[158,159] name[159,165] ([165,166] num[166,167] ,[167,168] [[169,170] num[170,171] ][171,172] )[172,173] .[173,174] name[174,180] )[180,181] ;[181,182] end=183
```

## parses: tree

```
Program[0,183] sourceType="module"
  body[0]: ExpressionStatement[77,95]
    expression: AssignmentExpression[77,94] operator="="
      left: MemberExpression[77,90]
        object: Identifier[77,82] name="Array"
        property: Identifier[83,90] name="species"
      right: Literal[93,94] value=1 raw="1"
  body[1]: ExpressionStatement[96,139]
    expression: AssignmentExpression[96,138] operator="="
      left: MemberExpression[96,130]
        object: MemberExpression[96,111]
          object: Identifier[96,101] name="Array"
          property: Identifier[102,111] name="prototype"
        property: Identifier[112,130] name="isConcatSpreadable"
      right: Literal[133,138] value=false raw="false"
  body[2]: ExpressionStatement[140,182]
    expression: CallExpression[140,181]
      callee: MemberExpression[140,151]
        object: Identifier[140,147] name="console"
        property: Identifier[148,151] name="log"
      arguments: MemberExpression[152,180]
        object: CallExpression[152,173]
          callee: MemberExpression[152,165]
            object: ArrayExpression[152,158]
              elements[0]: Literal[153,154] value=1 raw="1"
              elements[1]: Literal[156,157] value=2 raw="2"
            property: Identifier[159,165] name="concat"
          arguments[0]: Literal[166,167] value=3 raw="3"
          arguments[1]: ArrayExpression[169,172]
            elements: Literal[170,171] value=4 raw="4"
        property: Identifier[174,180] name="length"
```

## prints {"mode":"beautify"}: code

```
Array.species = 1;
Array.prototype.isConcatSpreadable = false;
console.log([1, 2].concat(3, [4]).length);
```

## prints {"mode":"minify"}: code

```
Array.species=1;Array.prototype.isConcatSpreadable=false;console.log([1,2].concat(3,[4]).length);
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"script"}: code

```
Array.species=1,Array.prototype.isConcatSpreadable=!1,console.log(4);
```

## prints {"mode":"copy"}: code

```
// Only the symbols say how `concat` joins, never properties of their names.
Array.species = 1;
Array.prototype.isConcatSpreadable = false;
console.log([1, 2].concat(3, [4]).length);

```
