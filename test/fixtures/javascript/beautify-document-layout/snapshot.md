## tokenizes: tokens

```
export[0,6] function[7,15] name[16,22] ([22,23] name[23,36] ,[36,37] name[38,52] ,[52,53] name[54,67] )[67,68] {[69,70] if[71,73] ([74,75] name[75,88] )[88,89] {[90,91] return[92,98] {[99,100] name[100,105] :[105,106] [[107,108] name[108,121] ,[121,122] name[123,137] ,[137,138] name[139,152] ][152,153] ,[153,154] name[155,159] :[159,160] name[161,164] `[164,165] template[165,187] ${[187,189] name[189,202] +/-[203,204] name[205,219] }[219,220] template[220,230] `[230,231] }[231,232] ;[232,233] }[234,235] return[236,242] name[243,247] ([247,248] name[248,261] ,[261,262] name[263,277] ,[277,278] name[279,292] )[292,293] ;[293,294] }[295,296] end=297
```

## parses: tree

```
Program[0,297] sourceType="module"
  body: ExportNamedDeclaration[0,296]
    declaration: FunctionDeclaration[7,296]
      id: Identifier[16,22] name="render"
      params[0]: Identifier[23,36] name="firstArgument"
      params[1]: Identifier[38,52] name="secondArgument"
      params[2]: Identifier[54,67] name="thirdArgument"
      body: BlockStatement[69,296]
        body[0]: IfStatement[71,235]
          test: Identifier[75,88] name="firstArgument"
          consequent: BlockStatement[90,235]
            body: ReturnStatement[92,233]
              argument: ObjectExpression[99,232]
                properties[0]: Property[100,153] kind="init"
                  key: Identifier[100,105] name="items"
                  value: ArrayExpression[107,153]
                    elements[0]: Identifier[108,121] name="firstArgument"
                    elements[1]: Identifier[123,137] name="secondArgument"
                    elements[2]: Identifier[139,152] name="thirdArgument"
                properties[1]: Property[155,231] kind="init"
                  key: Identifier[155,159] name="text"
                  value: TaggedTemplateExpression[161,231]
                    tag: Identifier[161,164] name="tag"
                    quasi: TemplateLiteral[164,231]
                      quasis[0]: TemplateElement[165,187] value={"raw":"first line\n  raw line ","cooked":"first line\n  raw line "}
                      quasis[1]: TemplateElement[220,230] value={"raw":"\nlast line","cooked":"\nlast line"} tail
                      expressions: BinaryExpression[189,219] operator="+"
                        left: Identifier[189,202] name="firstArgument"
                        right: Identifier[205,219] name="secondArgument"
        body[1]: ReturnStatement[236,294]
          argument: CallExpression[243,293]
            callee: Identifier[243,247] name="draw"
            arguments[0]: Identifier[248,261] name="firstArgument"
            arguments[1]: Identifier[263,277] name="secondArgument"
            arguments[2]: Identifier[279,292] name="thirdArgument"
```

## prints {"mode":"beautify"}: code

```
export function render(firstArgument, secondArgument, thirdArgument) {
  if (firstArgument) {
    return {
      items: [firstArgument, secondArgument, thirdArgument],
      text: tag`first line
  raw line ${firstArgument + secondArgument}
last line`
    };
  }
  return draw(firstArgument, secondArgument, thirdArgument);
}
```

## prints {"mode":"minify"}: code

```
export function render(firstArgument,secondArgument,thirdArgument){if(firstArgument){return{items:[firstArgument,secondArgument,thirdArgument],text:tag`first line
  raw line ${firstArgument+secondArgument}
last line`}}return draw(firstArgument,secondArgument,thirdArgument)}
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.js"}: code

```
export function render(
    firstArgument,
    secondArgument,
    thirdArgument
) {
    if (firstArgument) {
        return {
            items: [
                firstArgument,
                secondArgument,
                thirdArgument
            ],
            text: tag`first line
  raw line ${firstArgument + secondArgument}
last line`
        };
    }
    return draw(
        firstArgument,
        secondArgument,
        thirdArgument
    );
}
```

## prints {"mode":"beautify","printWidth":120}: code

```
export function render(firstArgument, secondArgument, thirdArgument) {
  if (firstArgument) {
    return { items: [firstArgument, secondArgument, thirdArgument], text: tag`first line
  raw line ${firstArgument + secondArgument}
last line` };
  }
  return draw(firstArgument, secondArgument, thirdArgument);
}
```

## prints {"mode":"minify","printWidth":10,"tabWidth":8}: code

```
export function render(firstArgument,secondArgument,thirdArgument){if(firstArgument){return{items:[firstArgument,secondArgument,thirdArgument],text:tag`first line
  raw line ${firstArgument+secondArgument}
last line`}}return draw(firstArgument,secondArgument,thirdArgument)}
```

## prints {"mode":"copy"}: code

```
export function render(firstArgument, secondArgument, thirdArgument) {
if (firstArgument) {
return {items: [firstArgument, secondArgument, thirdArgument], text: tag`first line
  raw line ${firstArgument + secondArgument}
last line`};
}
return draw(firstArgument, secondArgument, thirdArgument);
}

```
