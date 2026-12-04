## tokenizes: tokens

```
export[7,13] default[14,21] string[22,40|23,39]="export default a" export[47,53] default[54,61] string[62,82|63,81]="export default 'a'" export[89,95] default[96,103] string[104,130|105,129]="export function foo() {}" export[137,143] default[144,151] string[152,188|153,187]="export function foo() {return bar}" end=193
```

## parses: tree

```
Program[0,193] sourceType="module"
  body[0]: ExportDefaultDeclaration[7,40]
    declaration: Literal[22,40] value="export default a" raw="\"export default a\""
  body[1]: ExportDefaultDeclaration[47,82]
    declaration: Literal[62,82] value="export default 'a'" raw="\"export default 'a'\""
  body[2]: ExportDefaultDeclaration[89,130]
    declaration: Literal[104,130] value="export function foo() {}" raw="\"export function foo() {}\""
  body[3]: ExportDefaultDeclaration[137,188]
    declaration: Literal[152,188] value="export function foo() {return bar}" raw="\"export function foo() {return bar}\""
```

## parses: errors

```
warning[54,61]:duplicate-default-export warning[96,103]:duplicate-default-export warning[144,151]:duplicate-default-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export 'default' (3:13)
```
