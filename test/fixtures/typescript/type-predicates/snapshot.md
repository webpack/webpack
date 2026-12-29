## blanks: code

```
function isString(value         )                  {
	return typeof value === "string";
}
function assert(value         )                {}
function assertString(value         )                          {}
class Guard {
	isThis()                {
		return true;
	}
	assertThis()               {}
}
let asserts         ;

```

## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,23] )[32,33] {[51,52] return[54,60] typeof[61,67] name[68,73] ==/!=/===/!==[74,77] string[78,86|79,85]="string" ;[86,87] }[88,89] function[90,98] name[99,105] ([105,106] name[106,111] )[120,121] {[137,138] }[138,139] function[140,148] name[149,161] ([161,162] name[162,167] )[176,177] {[203,204] }[204,205] class[206,211] name[212,217] {[218,219] name[221,227] ([227,228] )[228,229] {[245,246] return[249,255] true[256,260] ;[260,261] }[263,264] name[266,276] ([276,277] )[277,278] {[293,294] }[294,295] }[296,297] name[298,301] name[302,309] ;[318,319] end=320
```

## parses: tree

```
Program[0,320] sourceType="module"
  body[0]: FunctionDeclaration[0,89]
    id: Identifier[9,17] name="isString"
    params: Identifier[18,23] name="value"
    body: BlockStatement[51,89]
      body: ReturnStatement[54,87]
        argument: BinaryExpression[61,86] operator="==="
          left: UnaryExpression[61,73] prefix operator="typeof"
            argument: Identifier[68,73] name="value"
          right: Literal[78,86] value="string" raw="\"string\""
  body[1]: FunctionDeclaration[90,139]
    id: Identifier[99,105] name="assert"
    params: Identifier[106,111] name="value"
    body: BlockStatement[137,139]
  body[2]: FunctionDeclaration[140,205]
    id: Identifier[149,161] name="assertString"
    params: Identifier[162,167] name="value"
    body: BlockStatement[203,205]
  body[3]: ClassDeclaration[206,297]
    id: Identifier[212,217] name="Guard"
    body: ClassBody[218,297]
      body[0]: MethodDefinition[221,264] kind="method"
        key: Identifier[221,227] name="isThis"
        value: FunctionExpression[227,264]
          body: BlockStatement[245,264]
            body: ReturnStatement[249,261]
              argument: Literal[256,260] value=true raw="true"
      body[1]: MethodDefinition[266,295] kind="method"
        key: Identifier[266,276] name="assertThis"
        value: FunctionExpression[276,295]
          body: BlockStatement[293,295]
  body[4]: VariableDeclaration[298,319] kind="let"
    declarations: VariableDeclarator[302,309]
      id: Identifier[302,309] name="asserts"
```

## prints {"mode":"beautify"}: code

```
function isString(value) {
  return typeof value === "string";
}
function assert(value) {}
function assertString(value) {}
class Guard {
  isThis() {
    return true;
  }
  assertThis() {}
}
let asserts;
```

## prints {"mode":"minify"}: code

```
function isString(value){return typeof value==="string"}function assert(value){}function assertString(value){}class Guard{isThis(){return true}assertThis(){}}let asserts;
```

## prints {"mode":"copy"}: code

```
function isString(value         )                  {
	return typeof value === "string";
}
function assert(value         )                {}
function assertString(value         )                          {}
class Guard {
	isThis()                {
		return true;
	}
	assertThis()               {}
}
let asserts         ;

```
