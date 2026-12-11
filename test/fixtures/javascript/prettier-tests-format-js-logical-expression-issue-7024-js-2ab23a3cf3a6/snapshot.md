## tokenizes: tokens

```
const[0,5] name[6,23] =[24,25] ([28,29] name[29,47] &&[48,50] name[55,59] .[59,60] name[60,72] ([72,73] name[73,82] .[82,83] name[83,94] ([94,95] )[95,96] )[96,97] ==/!=/===/!==[98,101] name[102,112] )[112,113] ||[114,116] ([119,120] ([120,121] !/~[121,122] name[122,140] &&[141,143] name[144,150] [[150,151] name[151,152] ][152,153] .[153,154] default[154,161] ==/!=/===/!==[162,165] true[166,170] )[170,171] ||[172,174] name[175,176] ==/!=/===/!==[177,180] num[181,182] )[182,183] ;[183,184] end=185
```

## parses: tree

```
Program[0,185] sourceType="module"
  body: VariableDeclaration[0,184] kind="const"
    declarations: VariableDeclarator[6,183]
      id: Identifier[6,23] name="radioSelectedAttr"
      init: LogicalExpression[28,183] operator="||"
        left: LogicalExpression[29,112] operator="&&"
          left: Identifier[29,47] name="isAnyValueSelected"
          right: BinaryExpression[55,112] operator="==="
            left: CallExpression[55,97]
              callee: MemberExpression[55,72]
                object: Identifier[55,59] name="node"
                property: Identifier[60,72] name="getAttribute"
              arguments: CallExpression[73,96]
                callee: MemberExpression[73,94]
                  object: Identifier[73,82] name="radioAttr"
                  property: Identifier[83,94] name="toLowerCase"
            right: Identifier[102,112] name="radioValue"
        right: LogicalExpression[120,182] operator="||"
          left: LogicalExpression[121,170] operator="&&"
            left: UnaryExpression[121,140] prefix operator="!"
              argument: Identifier[122,140] name="isAnyValueSelected"
            right: BinaryExpression[144,170] operator="==="
              left: MemberExpression[144,161]
                object: MemberExpression[144,153] computed
                  object: Identifier[144,150] name="values"
                  property: Identifier[151,152] name="a"
                property: Identifier[154,161] name="default"
              right: Literal[166,170] value=true raw="true"
          right: BinaryExpression[175,182] operator="==="
            left: Identifier[175,176] name="a"
            right: Literal[181,182] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
const radioSelectedAttr =
  isAnyValueSelected &&
    node.getAttribute(radioAttr.toLowerCase()) === radioValue ||
  (!isAnyValueSelected && values[a].default === true || a === 0);
```

## prints {"mode":"minify"}: code

```
const radioSelectedAttr=isAnyValueSelected&&node.getAttribute(radioAttr.toLowerCase())===radioValue||(!isAnyValueSelected&&values[a].default===true||a===0);
```

## prints {"mode":"copy"}: code

```
const radioSelectedAttr =
  (isAnyValueSelected &&
    node.getAttribute(radioAttr.toLowerCase()) === radioValue) ||
  ((!isAnyValueSelected && values[a].default === true) || a === 0);

```
