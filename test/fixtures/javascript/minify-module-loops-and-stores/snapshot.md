## tokenizes: tokens

```
comment[0,7|2,7|0,2]// class[8,13] name[14,19] {[20,21] }[21,22] name[23,28] .[28,29] name[29,34] =[35,36] num[37,38] ;[38,39] export[40,46] name[47,52] function[53,61] name[62,66] ([66,67] )[67,68] {[69,70] name[72,75] name[76,81] =[82,83] ([84,85] num[85,86] )[86,87] .[87,88] name[88,93] ;[93,94] for[96,99] ([100,101] name[101,104] [[105,106] name[106,110] ,[110,111] name[112,117] ][117,118] name[119,121] name[122,127] )[127,128] ;[129,130] }[131,132] export[133,139] name[140,145] function[146,154] name[155,160] ([160,161] name[161,166] )[166,167] {[168,169] name[171,176] :[176,177] for[178,181] ([182,183] ;[183,184] ;[184,185] )[185,186] {[187,188] for[191,194] ([195,196] name[196,201] ;[201,202] name[203,207] ([207,208] name[208,213] )[213,214] &&[215,217] num[218,219] ==/!=/===/!==[220,223] name[224,229] .[229,230] name[230,233] ;[233,234] )[235,236] ;[237,238] }[240,241] }[242,243] end=244
```

## parses: tree

```
Program[0,244] sourceType="module"
  body[0]: ClassDeclaration[8,22]
    id: Identifier[14,19] name="Local"
    body: ClassBody[20,22]
  body[1]: ExpressionStatement[23,39]
    expression: AssignmentExpression[23,38] operator="="
      left: MemberExpression[23,34]
        object: Identifier[23,28] name="Local"
        property: Identifier[29,34] name="extra"
      right: Literal[37,38] value=1 raw="1"
  body[2]: ExportNamedDeclaration[40,132]
    declaration: FunctionDeclaration[47,132] async
      id: Identifier[62,66] name="sums"
      body: BlockStatement[69,132]
        body[0]: VariableDeclaration[72,94] kind="let"
          declarations: VariableDeclarator[76,93]
            id: Identifier[76,81] name="pairs"
            init: MemberExpression[84,93]
              object: Literal[85,86] value=0 raw="0"
              property: Identifier[88,93] name="pairs"
        body[1]: ForOfStatement[96,130]
          left: VariableDeclaration[101,118] kind="let"
            declarations: VariableDeclarator[105,118]
              id: ArrayPattern[105,118]
                elements[0]: Identifier[106,110] name="left"
                elements[1]: Identifier[112,117] name="right"
          right: Identifier[122,127] name="pairs"
          body: EmptyStatement[129,130]
  body[3]: ExportNamedDeclaration[133,243]
    declaration: FunctionDeclaration[140,243] async
      id: Identifier[155,160] name="loops"
      params: Identifier[161,166] name="value"
      body: BlockStatement[168,243]
        body: LabeledStatement[171,241]
          label: Identifier[171,176] name="outer"
          body: ForStatement[178,241]
            body: BlockStatement[187,241]
              body: ForStatement[191,238]
                init: Identifier[196,201] name="value"
                test: LogicalExpression[203,233] operator="&&"
                  left: CallExpression[203,214]
                    callee: Identifier[203,207] name="eval"
                    arguments: Identifier[208,213] name="value"
                  right: BinaryExpression[218,233] operator="!=="
                    left: Literal[218,219] value=1 raw="1"
                    right: MemberExpression[224,233]
                      object: Identifier[224,229] name="value"
                      property: Identifier[230,233] name="tag"
                body: EmptyStatement[237,238]
```

## prints {"mode":"beautify"}: code

```
class Local {}
Local.extra = 1;
export async function sums() {
  let pairs = (0).pairs;
  for (let [left, right] of pairs) ;
}
export async function loops(value) {
  outer: for (;;) {
    for (value; eval(value) && 1 !== value.tag;) ;
  }
}
```

## prints {"mode":"minify"}: code

```
class Local{}Local.extra=1;export async function sums(){let pairs=(0).pairs;for(let[left,right]of pairs);}export async function loops(value){outer:for(;;){for(value;eval(value)&&1!==value.tag;);}}
```

## prints {"mode":"minify","sourceType":"module","compress":{"passes":2,"ecma":2020},"ecma":2020,"mangle":true}: code

```
class Local{}Local.extra=1;export async function sums(){let a=(0).pairs;for(let[o,e]of a);}export async function loops(value){for(;;)for(;eval(value)&&value.tag!==1;);}
```

## prints {"mode":"minify","sourceType":"module","compress":{"passes":2},"mangle":{"toplevel":true},"toplevel":true,"format":{"comments":"all"}}: code

```
// kept
class Local{}Local.extra=1;export async function sums(){let a=(0).pairs;for(let[o,e]of a);}export async function loops(value){for(;;)for(;eval(value)&&value.tag!==1;);}
```

## prints {"mode":"copy"}: code

```
// kept
class Local {}
Local.extra = 1;
export async function sums() {
	let pairs = (0).pairs;
	for (let [left, right] of pairs) ;
}
export async function loops(value) {
	outer: for (;;) {
		for (value; eval(value) && 1 !== value.tag; ) ;
	}
}

```
