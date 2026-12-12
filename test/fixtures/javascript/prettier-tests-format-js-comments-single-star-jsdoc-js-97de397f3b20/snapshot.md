## tokenizes: tokens

```
comment[0,23|2,21|0,2]/* if[25,27] ([27,28] true[28,32] )[32,33] {[34,35] comment[40,63|42,61|40,42]/* }[64,65] comment[69,116|71,114|69,71]/* comment[120,166|122,164|120,122]/* comment[170,217|172,215|170,172]/* comment[219,561|221,559|219,221]/* end=562
```

## parses: tree

```
Program[0,562] sourceType="module"
  body: IfStatement[25,65]
    test: Literal[28,32] value=true raw="true"
    consequent: BlockStatement[34,65]
```

## prints {"mode":"beautify"}: code

```
if (true) {}
```

## prints {"mode":"minify"}: code

```
if(true){}
```

## prints {"mode":"copy"}: code

```
/*
 * Looking good!
 */

if(true) {
    /*
     * Oh no
     */
}

  /** first line
* second line
   * third line */

  /* first line
* second line
   * third line */

  /*! first line
*second line
   *  third line */

/*!
* Extracted from vue codebase
* https://github.com/vuejs/vue/blob/cfd73c2386623341fdbb3ac636c4baf84ea89c2c/src/compiler/parser/html-parser.js
* HTML Parser By John Resig (ejohn.org)
* Modified by Juriy "kangax" Zaytsev
* Original code by Erik Arvidsson, Mozilla Public License
* http://erik.eae.net/simplehtmlparser/simplehtmlparser.js
*/

```
