## tokenizes: tokens

```
import[0,6] {[7,8] }[8,9] name[10,14] comment[15,29|17,27|15,17]/* comment[30,44|32,42|30,32]/* string[44,47|45,46]="a" ;[47,48] comment[49,83|51,83|49,51]// import[84,90] comment[91,114|93,112|91,93]/* comment[115,125|117,123|115,117]/* string[126,129|127,128]="a" ;[129,130] comment[131,162|133,162|131,133]// end=163
```

## parses: tree

```
Program[0,163] sourceType="module"
  body[0]: ImportDeclaration[0,48]
    source: Literal[44,47] value="a" raw="'a'"
  body[1]: ImportDeclaration[84,130]
    source: Literal[126,129] value="a" raw="\"a\""
```

## prints {"mode":"beautify"}: code

```
import "a";
import "a";
```

## prints {"mode":"minify"}: code

```
import"a";import"a";
```

## prints {"mode":"copy"}: code

```
import {} from /* 😄😄😄😄 */ /* 😄😄😄😄 */'a';
//     ^^^^^^^ SHOLUL print `from`
import /* 😄😄😄😄😄😄😄___ */ /* from */ "a";
//    ^ Should NOT print `from`

```
