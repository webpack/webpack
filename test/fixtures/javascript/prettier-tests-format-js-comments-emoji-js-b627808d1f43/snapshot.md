## tokenizes: tokens

```
comment[0,11|2,9|0,2]/* const[13,18] name[19,23] =[24,25] string[26,30|27,29]="💖" comment[31,46|33,46|31,33]// comment[47,74|49,74|47,49]// end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body: VariableDeclaration[13,30] kind="const"
    declarations: VariableDeclarator[19,30]
      id: Identifier[19,23] name="test"
      init: Literal[26,30] value="💖" raw="'💖'"
```

## prints {"mode":"beautify"}: code

```
const test = "💖";
```

## prints {"mode":"minify"}: code

```
const test="💖";
```

## prints {"mode":"copy"}: code

```
/* #2091 */

const test = '💖'
// This comment
// should not get collapsed

```
